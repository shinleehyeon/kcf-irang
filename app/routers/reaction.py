import json, logging
from typing import Dict
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, HTTPException
from services.reaction import ReactionService
from schemas.reaction import ScenarioResponse, ConversationSessionRequest, ConversationSessionResponse, SessionInfoResponse
from unicodedata import name

logger = logging.getLogger(__name__)
router = APIRouter()

reaction_service = ReactionService()

@router.post("/scenario/generate", response_model=ScenarioResponse)
async def generate_scenario():
    try:
        return reaction_service.generate_scenario()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/conversation/session", response_model=ConversationSessionResponse)
async def create_conversation_session(request: ConversationSessionRequest):
    result = reaction_service.create_conversation_session(request.scenario_id)

    if result["status"] == "success":
        return ConversationSessionResponse(**result)
    else:
        raise HTTPException(status_code=400, detail=result["message"])

@router.websocket("/ws/conversation")
async def websocket_conversation(websocket: WebSocket): # 시나리오 ID 제거
    try:
        await websocket.accept()
        cookies = websocket.cookies
        scenario_id = cookies.get("scenario_id")
        name = cookies.get("name", "사용자")

        result = reaction_service.create_conversation_session(scenario_id, name)
        if result["status"] != "success":
            await websocket.send_json({
                "type": "error",
                "message": result["message"]
            })
            await websocket.close(code=1008)
            return

        await websocket.send_json({
            "type": "session_created",
            "scenario_id": scenario_id,
            "message": "WebSocket connected and session created"
        })

        opening_line = result.get("opening_line")
        if opening_line:
            await websocket.send_json({
                "type": "opening_line",
                "speaker": opening_line["speaker"],
                "text": opening_line["text"],
                "voice": opening_line["voice"]
            })

        while True:
            try:
                message = await websocket.receive_json()
                message_type = message.get("type")

                if message_type == "start_recording":
                    await websocket.send_json({
                        "type": "recording_started",
                        "message": "Audio recording started"
                    })

                elif message_type == "audio_chunk":
                    audio_data_b64 = message.get("data", "")
                    if audio_data_b64:
                        result = await reaction_service.process_audio_chunk(scenario_id, audio_data_b64)

                        # 모든 결과 전송
                        await websocket.send_json(result)

                        # 자동 STT 완료 시 LLM 처리
                        if result.get("type") == "auto_stt_completed":
                            user_input = result.get("text", "")
                            if user_input.strip():
                                async for llm_result in reaction_service.process_llm_and_tts(scenario_id, user_input):
                                    await websocket.send_json(llm_result)

                                    if llm_result.get("type") == "llm_complete" and llm_result.get("has_end_flag"):
                                        session_info = reaction_service.get_session_info(scenario_id)
                                        await websocket.send_json({
                                            "type": "conversation_end",
                                            "message": "Conversation completed",
                                            "session_data": session_info.get("data") if session_info.get("status") == "success" else None
                                        })
                                        return

                elif message_type == "end_recording":
                    stt_result = await reaction_service.finalize_stt(scenario_id)
                    await websocket.send_json(stt_result)

                    if stt_result.get("type") == "final_transcript":
                        user_input = stt_result.get("text", "")
                        if user_input.strip():
                            async for llm_result in reaction_service.process_llm_and_tts(scenario_id, user_input):
                                await websocket.send_json(llm_result)

                                if llm_result.get("type") == "llm_complete" and llm_result.get("has_end_flag"):
                                    session_info = reaction_service.get_session_info(scenario_id)
                                    await websocket.send_json({
                                        "type": "conversation_end",
                                        "message": "Conversation completed",
                                        "session_data": session_info.get("data") if session_info.get("status") == "success" else None
                                    })
                                    return

                elif message_type == "restart_recording":
                    await websocket.send_json({
                        "type": "recording_restarted",
                        "message": "Ready for new audio input"
                    })

                elif message_type == "text_input":
                    text = message.get("text", "")
                    if text.strip():
                        async for llm_result in reaction_service.process_llm_and_tts(scenario_id, text):
                            await websocket.send_json(llm_result)

                            if llm_result.get("type") == "llm_complete" and llm_result.get("has_end_flag"):
                                session_info = reaction_service.get_session_info(scenario_id)
                                await websocket.send_json({
                                    "type": "conversation_end",
                                    "message": "Conversation completed",
                                    "session_data": session_info.get("data") if session_info.get("status") == "success" else None
                                })
                                return

                elif message_type == "session_data":
                    session_data = message.get("data", {})
                    await websocket.send_json({
                        "type": "session_data_received",
                        "message": "Session data received",
                        "data": session_data
                    })

                elif message_type == "end_session":
                    result = reaction_service.close_conversation_session(scenario_id)
                    await websocket.send_json({
                        "type": "session_ended",
                        "message": result["message"]
                    })
                    break

                elif message_type == "ping":
                    await websocket.send_json({"type": "pong"})

                else:
                    await websocket.send_json({
                        "type": "error",
                        "message": f"Unknown message type: {message_type}"
                    })

            except WebSocketDisconnect:
                break
            except json.JSONDecodeError:
                await websocket.send_json({
                    "type": "error",
                    "message": "Invalid JSON format"
                })
            except Exception as msg_error:
                logger.error(f"Message processing error: {str(msg_error)}")
                await websocket.send_json({
                    "type": "error",
                    "message": f"Message processing error: {str(msg_error)}"
                })

    except WebSocketDisconnect:
        pass
    except Exception as ws_error:
        logger.error(f"WebSocket error: {str(ws_error)}")
        try:
            await websocket.send_json({
                "type": "error",
                "message": f"WebSocket error: {str(ws_error)}"
            })
        except:
            pass
    finally:
        try:
            reaction_service.close_conversation_session(scenario_id)
        except:
            pass

@router.delete("/conversation/session/{scenario_id}", response_model=Dict[str, str])
async def close_conversation_session(scenario_id: int):
    result = reaction_service.close_conversation_session(scenario_id)
    if result["status"] == "success":
        return {"status": "success", "message": result["message"]}
    else:
        raise HTTPException(status_code=404, detail=result["message"])

@router.get("/conversation/session/{scenario_id}", response_model=SessionInfoResponse)
async def get_session_info(scenario_id: int):
    result = reaction_service.get_session_info(scenario_id)
    if result["status"] == "success":
        return SessionInfoResponse(**result)
    else:
        raise HTTPException(status_code=404, detail=result["message"])

@router.post("/conversation/cleanup", response_model=Dict[str, str])
async def cleanup_old_sessions():
    reaction_service.cleanup_old_sessions()
    return {"message": "Old sessions cleaned up"}
