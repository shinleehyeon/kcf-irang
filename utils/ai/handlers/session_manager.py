import time
import uuid
from typing import Dict, Any, Optional, List
from dataclasses import dataclass
from utils.logger import Logger

logger = Logger()

@dataclass
class ConversationSession:
    session_id: str
    scenario_id: int
    scenario_data: Dict[str, Any]
    user_name: str
    conversation_history: List[Dict[str, Any]]
    audio_buffer: List[bytes]
    last_audio_time: float
    is_processing: bool
    created_at: float

class SessionManager:
    def __init__(self):
        self.sessions: Dict[str, ConversationSession] = {}
        self.silence_threshold = 0.8  # 0.8초로 단축

    def create_session(self, scenario_id: int) -> str:
        session_id = str(uuid.uuid4())
        scenario_data = self._get_scenario_data(scenario_id)
        user_name = self._get_user_name(scenario_id)

        session = ConversationSession(
            session_id=session_id,
            scenario_id=scenario_id,
            scenario_data=scenario_data,
            user_name=user_name,
            conversation_history=[],
            audio_buffer=[],
            last_audio_time=time.time(),
            is_processing=False,
            created_at=time.time()
        )

        self.sessions[session_id] = session
        logger.info(f"Session created: {session_id} for scenario: {scenario_id}")
        return session_id

    def get_session(self, session_id: str) -> Optional[ConversationSession]:
        return self.sessions.get(session_id)

    def add_audio_chunk(self, session_id: str, audio_data: bytes) -> bool:
        session = self.sessions.get(session_id)
        if not session:
            return False

        session.audio_buffer.append(audio_data)
        session.last_audio_time = time.time()
        return True

    def get_combined_audio(self, session_id: str) -> Optional[bytes]:
        session = self.sessions.get(session_id)
        if not session or not session.audio_buffer:
            return None

        return b''.join(session.audio_buffer)

    def clear_audio_buffer(self, session_id: str) -> bool:
        session = self.sessions.get(session_id)
        if not session:
            return False

        session.audio_buffer = []
        return True

    def add_conversation_turn(self, session_id: str, role: str, content: str) -> bool:
        session = self.sessions.get(session_id)
        if not session:
            return False

        session.conversation_history.append({
            "role": role,
            "content": content,
            "timestamp": time.time()
        })
        return True

    def set_processing_state(self, session_id: str, is_processing: bool) -> bool:
        session = self.sessions.get(session_id)
        if not session:
            return False

        session.is_processing = is_processing
        return True

    def is_silence_detected(self, session_id: str) -> bool:
        session = self.sessions.get(session_id)
        if not session:
            return False

        return time.time() - session.last_audio_time >= self.silence_threshold

    def close_session(self, session_id: str) -> bool:
        if session_id in self.sessions:
            logger.info(f"Session closed: {session_id}")
            del self.sessions[session_id]
            return True
        return False

    def cleanup_old_sessions(self, max_age_hours: int = 24):
        current_time = time.time()
        expired_sessions = []

        for session_id, session in self.sessions.items():
            if (current_time - session.created_at) > (max_age_hours * 3600):
                expired_sessions.append(session_id)

        for session_id in expired_sessions:
            self.close_session(session_id)

    def _get_scenario_data(self, scenario_id: int) -> Dict[str, Any]:
        data = {
        "location": "공원",
        "current_situation": "산책하는 도중 우연히 다른 방문객을 만남",
        "characters": {
                "person1": {
                    "name": "이현우",
                    "relationship": "처음 만나는 사람",
                    "voice": "alloy",
                    "is_first_speaker": True,
                    "opening_line": "안녕하세요, 오늘 날씨가 좋네요!"
                },
                "person2": {
                    "name": "김지민",
                    "relationship": "공원 방문객",
                    "voice": "nova",
                    "is_first_speaker": False,
                    "opening_line": None
                }
            }
        }
        return data


    def _get_user_name(self, scenario_id: int) -> str:
        return "박해영"
