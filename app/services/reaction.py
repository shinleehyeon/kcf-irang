import base64
from typing import Any, Dict, AsyncGenerator, Optional
from schemas.reaction import ScenarioResponse
from utils.logger import Logger
from utils.ai.conversation import ConversationHandler
from unicodedata import name

logger = Logger()

class ReactionService:
    def __init__(self):
        self.conversation_handler = ConversationHandler()
        self._prompts = None

    @property
    def prompts(self):
        if self._prompts is None:
            from prompts.prompts import Prompts
            self._prompts = Prompts()
        return self._prompts

    def generate_scenario(self):
        try:
            from utils.ai.llm import LLMService
            from utils.commons import extract_dicts
            llm_service = LLMService()
            response = llm_service.pipeline(prompt=self.prompts.scenario_prompt, callback=extract_dicts)
            return ScenarioResponse(status="success", code=200, data=response)
        except Exception as e:
            return ScenarioResponse(status="error", code=400, message=str(e))

    def create_conversation_session(self, scenario_id: int, name: str) -> Dict[str, Any]:
        try:
            result_scenario_id = self.conversation_handler.create_session(scenario_id, name)
            session_info = self.conversation_handler.get_session_info(result_scenario_id)
            opening_line = self.conversation_handler.get_opening_line(result_scenario_id)

            return {
                "status": "success",
                "scenario_id": result_scenario_id,
                "session_info": session_info,
                "opening_line": opening_line
            }
        except Exception as e:
            logger.error(f"Session creation error: {str(e)}")
            return {"status": "error", "message": str(e)}

    async def process_audio_chunk(self, scenario_id: int, audio_data_b64: str) -> Dict[str, Any]:
        try:
            audio_data = base64.b64decode(audio_data_b64)
            return await self.conversation_handler.process_audio_chunk(scenario_id, audio_data)
        except Exception as e:
            logger.error(f"Audio chunk processing error: {str(e)}")
            return {"type": "error", "message": str(e)}

    async def finalize_stt(self, scenario_id: int) -> Dict[str, Any]:
        try:
            return await self.conversation_handler.finalize_stt(scenario_id)
        except Exception as e:
            logger.error(f"STT finalization error: {str(e)}")
            return {"type": "error", "message": str(e)}

    async def process_llm_and_tts(self, scenario_id: int, user_input: str) -> AsyncGenerator[Dict[str, Any], None]:
        try:
            async for result in self.conversation_handler.process_llm_response(scenario_id, user_input):
                yield result
        except Exception as e:
            logger.error(f"LLM/TTS processing error: {str(e)}")
            yield {"type": "error", "message": str(e)}

    def get_session_info(self, scenario_id: int) -> Dict[str, Any]:
        session_info = self.conversation_handler.get_session_info(scenario_id)
        if session_info:
            return {"status": "success", "data": session_info}
        return {"status": "error", "message": "Session not found"}

    def close_conversation_session(self, scenario_id: int) -> Dict[str, Any]:
        try:
            success = self.conversation_handler.close_session(scenario_id)
            if success:
                return {"status": "success", "message": "Session closed"}
            return {"status": "error", "message": "Session not found"}
        except Exception as e:
            logger.error(f"Session closure error: {str(e)}")
            return {"status": "error", "message": str(e)}

    def check_auto_stt_completed(self, scenario_id: int) -> Optional[Dict[str, Any]]:
        return self.conversation_handler.check_auto_stt_completed(scenario_id)

    def cleanup_old_sessions(self):
        try:
            self.conversation_handler.cleanup_old_sessions()
        except Exception as e:
            logger.error(f"Cleanup error: {str(e)}")
