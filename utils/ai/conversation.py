import asyncio
import base64
import time
from typing import Dict, Any, AsyncGenerator, Optional
from .handlers.session_manager import SessionManager
from .handlers.stt_handler import STTHandler
from .handlers.llm_handler import LLMHandler
from .handlers.tts_handler import TTSHandler
from utils.logger import Logger

logger = Logger()

class ConversationHandler:
    def __init__(self):
        self.session_manager = SessionManager()
        self.stt_handler = STTHandler()
        self.llm_handler = LLMHandler()
        self.tts_handler = TTSHandler()
        self.session_transcripts = {}  # 세션별 최근 STT 결과 저장

    def create_session(self, scenario_id: int, user_name: str) -> int:
        session_id = self.session_manager.create_session(scenario_id, user_name)
        self.session_transcripts[scenario_id] = {
            "last_transcript": "",
            "stable_count": 0,
            "similarity_threshold": 0.85,
            "stable_threshold": 3
        }
        return scenario_id

    def create_session(self, scenario_id: int, user_name: str) -> str:
        return self.session_manager.create_session(scenario_id, user_name)

    async def process_audio_chunk(self, scenario_id: str, audio_data: bytes) -> Dict[str, Any]:
        try:
            session = self.session_manager.get_session(scenario_id)
            if not session:
                return {"type": "error", "message": "Session not found"}

            if session.is_processing:
                return {"type": "info", "message": "Processing in progress"}

            self.session_manager.add_audio_chunk(scenario_id, audio_data)

            # 충분한 오디오 데이터가 쌓였을 때만 STT 시도
            combined_audio = self.session_manager.get_combined_audio(scenario_id)
            if combined_audio and len(combined_audio) > 5000:  # 5KB 이상
                transcript = await self.stt_handler.transcribe_realtime(combined_audio)
                if transcript:
                    # 텍스트 유사도 기반 완료 감지
                    is_completed = self._check_transcript_stability(scenario_id, transcript)

                    if is_completed:
                        # 자동 STT 완료
                        logger.info(f"Auto STT completed by similarity for scenario {scenario_id}: {transcript}")
                        await self._finalize_stt_auto(scenario_id, transcript)
                        return {
                            "type": "auto_stt_completed",
                            "text": transcript,
                            "trigger": "similarity"
                        }
                    else:
                        return {
                            "type": "realtime_transcript",
                            "text": transcript,
                            "is_partial": True,
                            "stability": self.session_transcripts[scenario_id]["stable_count"]
                        }

            return {"type": "processing", "message": "Audio chunk processed"}

        except Exception as e:
            logger.error(f"Audio chunk processing error: {str(e)}")
            return {"type": "error", "message": str(e)}

    def _check_transcript_stability(self, scenario_id: str, current_transcript: str) -> bool:
        """텍스트 유사도로 STT 완료 여부 판단"""
        if scenario_id not in self.session_transcripts:
            return False

        transcript_data = self.session_transcripts[scenario_id]
        last_transcript = transcript_data["last_transcript"]

        # 유사도 계산
        similarity = self._calculate_text_similarity(current_transcript, last_transcript)

        if similarity >= transcript_data["similarity_threshold"]:
            # 유사한 경우 카운트 증가
            transcript_data["stable_count"] += 1
            logger.info(f"Transcript similarity: {similarity:.2f}, stable_count: {transcript_data['stable_count']}")
        else:
            # 다른 경우 카운트 리셋
            transcript_data["stable_count"] = 0

        # 현재 텍스트를 마지막 텍스트로 업데이트
        transcript_data["last_transcript"] = current_transcript

        # 안정화 임계값 도달 시 완료
        return transcript_data["stable_count"] >= transcript_data["stable_threshold"]

    async def _check_silence(self, scenario_id: str):
        """무음 감지 및 STT 종료"""
        await asyncio.sleep(self.session_manager.silence_threshold)

        session = self.session_manager.get_session(scenario_id)
        if not session:
            return

        # 마지막 오디오로부터 충분한 시간이 지났고, 처리 중이 아닌 경우
        if (time.time() - session.last_audio_time >= self.session_manager.silence_threshold and
            not session.is_processing and
            session.audio_buffer):

            # 자동 종료 트리거
            logger.info(f"Auto silence detected for scenario {scenario_id}, triggering STT finalization")
            await self._finalize_stt_auto(scenario_id)

    async def _finalize_stt_auto(self, scenario_id: str, final_transcript: str = None):
        """자동 STT 최종 처리 (텍스트 유사도 기반)"""
        session = self.session_manager.get_session(scenario_id)
        if not session or session.is_processing:
            return

        self.session_manager.set_processing_state(scenario_id, True)

        try:
            # 이미 최종 텍스트가 있으면 사용, 없으면 다시 STT
            if final_transcript:
                transcript = final_transcript
            else:
                combined_audio = self.session_manager.get_combined_audio(scenario_id)
                if not combined_audio:
                    self.session_manager.set_processing_state(scenario_id, False)
                    return

                transcript = await self.stt_handler.transcribe_audio(combined_audio)
                if not transcript:
                    self.session_manager.set_processing_state(scenario_id, False)
                    return

            self.session_manager.clear_audio_buffer(scenario_id)
            self.session_manager.add_conversation_turn(scenario_id, "user", transcript)

            # 세션 transcript 데이터 리셋
            if scenario_id in self.session_transcripts:
                self.session_transcripts[scenario_id]["last_transcript"] = ""
                self.session_transcripts[scenario_id]["stable_count"] = 0

            logger.info(f"Auto STT completed for scenario {scenario_id}: {transcript[:50]}...")

        except Exception as e:
            logger.error(f"Auto STT finalization error: {str(e)}")
            self.session_manager.set_processing_state(scenario_id, False)

    async def finalize_stt(self, scenario_id: str) -> Dict[str, Any]:
        """수동 STT 종료"""
        try:
            session = self.session_manager.get_session(scenario_id)
            if not session:
                return {"type": "error", "message": "Session not found"}

            self.session_manager.set_processing_state(scenario_id, True)

            combined_audio = self.session_manager.get_combined_audio(scenario_id)
            if not combined_audio:
                self.session_manager.set_processing_state(scenario_id, False)
                return {"type": "error", "message": "No audio data"}

            final_transcript = await self.stt_handler.transcribe_audio(combined_audio)
            if not final_transcript:
                self.session_manager.set_processing_state(scenario_id, False)
                return {"type": "error", "message": "STT failed"}

            self.session_manager.clear_audio_buffer(scenario_id)
            self.session_manager.add_conversation_turn(scenario_id, "user", final_transcript)

            return {
                "type": "final_transcript",
                "text": final_transcript,
                "is_partial": False
            }

        except Exception as e:
            logger.error(f"STT finalization error: {str(e)}")
            self.session_manager.set_processing_state(scenario_id, False)
            return {"type": "error", "message": str(e)}

    async def process_llm_response(self, scenario_id: str, user_input: str) -> AsyncGenerator[Dict[str, Any], None]:
        try:
            session = self.session_manager.get_session(scenario_id)
            if not session:
                yield {"type": "error", "message": "Session not found"}
                return

            yield {"type": "llm_start", "message": "AI response starting"}

            full_response = ""
            sentence_buffer = ""

            async for chunk in self.llm_handler.generate_response_stream(
                session.user_name,
                session.scenario_data,
                session.conversation_history,
                user_input
            ):
                if chunk:
                    full_response += chunk
                    sentence_buffer += chunk

                    yield {
                        "type": "llm_chunk",
                        "text": chunk,
                        "full_text": full_response
                    }

                    # 문장 단위로 TTS 처리
                    sentences = self.llm_handler.split_by_sentences(sentence_buffer)
                    if len(sentences) > 1:
                        # 완성된 문장들 처리 (마지막 제외)
                        for sentence in sentences[:-1]:
                            if sentence.strip() and len(sentence.strip()) > 3:
                                yield {
                                    "type": "tts_request",
                                    "text": sentence.strip(),
                                    "voice": self._get_current_speaker_voice(session)
                                }

                                async for tts_result in self._process_tts(sentence.strip(), session):
                                    yield tts_result

                        # 마지막 불완전한 문장만 버퍼에 유지
                        sentence_buffer = sentences[-1] if sentences else ""

            # 남은 텍스트 TTS 처리
            if sentence_buffer.strip() and len(sentence_buffer.strip()) > 3:
                yield {
                    "type": "tts_request",
                    "text": sentence_buffer.strip(),
                    "voice": self._get_current_speaker_voice(session)
                }

                async for tts_result in self._process_tts(sentence_buffer.strip(), session):
                    yield tts_result

            has_end_flag = self.llm_handler.check_end_flag(full_response)
            clean_response = self.llm_handler.remove_end_flag(full_response)

            self.session_manager.add_conversation_turn(scenario_id, "assistant", clean_response)

            yield {
                "type": "llm_complete",
                "full_response": clean_response,
                "has_end_flag": has_end_flag
            }

            self.session_manager.set_processing_state(scenario_id, False)

        except Exception as e:
            logger.error(f"LLM processing error: {str(e)}")
            yield {"type": "error", "message": str(e)}
            self.session_manager.set_processing_state(scenario_id, False)

    async def _process_tts(self, text: str, session) -> AsyncGenerator[Dict[str, Any], None]:
        try:
            voice = self._get_current_speaker_voice(session)
            audio_b64 = await self.tts_handler.text_to_speech_base64(text, voice)

            if audio_b64:
                yield {
                    "type": "tts_audio",
                    "text": text,
                    "audio": audio_b64,
                    "format": "mp3",
                    "voice": voice
                }
            else:
                yield {"type": "error", "message": "TTS failed"}

        except Exception as e:
            logger.error(f"TTS processing error: {str(e)}")
            yield {"type": "error", "message": str(e)}

    def _get_current_speaker_voice(self, session) -> str:
        characters = session.scenario_data.get("characters", {})

        person1 = characters.get("person1", {})
        person2 = characters.get("person2", {})

        if person1.get("is_first_speaker"):
            return person1.get("voice", "nova")
        elif person2.get("is_first_speaker"):
            return person2.get("voice", "nova")
        else:
            return person1.get("voice", "nova")

    def get_session_info(self, scenario_id: str) -> Optional[Dict[str, Any]]:
        session = self.session_manager.get_session(scenario_id)
        if not session:
            return None

        return {
            "session_id": session.session_id,
            "scenario_id": session.scenario_id,
            "user_name": session.user_name,
            "scenario_data": session.scenario_data,
            "conversation_history": session.conversation_history,
            "is_processing": session.is_processing
        }

    def get_opening_line(self, scenario_id: str) -> Optional[Dict[str, Any]]:
        session = self.session_manager.get_session(scenario_id)
        if not session:
            return None

        characters = session.scenario_data.get("characters", {})

        for person_key, person_data in characters.items():
            if person_data.get("is_first_speaker") and person_data.get("opening_line"):
                return {
                    "speaker": person_data.get("name"),
                    "text": person_data.get("opening_line"),
                    "voice": person_data.get("voice", "nova")
                }

        return None

    def close_session(self, scenario_id: str) -> bool:
        return self.session_manager.close_session(scenario_id)

    def _calculate_text_similarity(self, text1: str, text2: str) -> float:
        """텍스트 유사도 계산 (간단한 방법)"""
        if not text1 or not text2:
            return 0.0

        # 공백 제거 후 비교
        text1 = text1.strip().replace(" ", "")
        text2 = text2.strip().replace(" ", "")

        if text1 == text2:
            return 1.0

        # 더 긴 텍스트 기준으로 유사도 계산
        longer = text1 if len(text1) > len(text2) else text2
        shorter = text2 if len(text1) > len(text2) else text1

        if len(longer) == 0:
            return 0.0

        # 짧은 텍스트가 긴 텍스트에 포함되어 있는지 확인
        if shorter in longer:
            return len(shorter) / len(longer)

        # 공통 문자 비율 계산
        common_chars = 0
        for char in shorter:
            if char in longer:
                common_chars += 1

        return common_chars / len(longer)

    # 자동 STT 완료 상태 확인 (WebSocket에서 폴링용)
    def check_auto_stt_completed(self, scenario_id: str) -> Optional[Dict[str, Any]]:
        """자동 STT 완료 여부 확인"""
        session = self.session_manager.get_session(scenario_id)
        if not session:
            return None

        # 오디오 버퍼가 비어있고 처리 중이 아니면서 대화 히스토리에 새로운 user 메시지가 있으면
        if (not session.audio_buffer and
            not session.is_processing and
            session.conversation_history and
            session.conversation_history[-1].get("role") == "user"):

            return {
                "type": "auto_stt_completed",
                "text": session.conversation_history[-1].get("content"),
                "timestamp": session.conversation_history[-1].get("timestamp")
            }

        return None
