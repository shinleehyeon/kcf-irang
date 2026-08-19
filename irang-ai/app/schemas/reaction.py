from typing import Dict, List, Any, Optional, Literal
from pydantic import BaseModel

class ScenarioResponse(BaseModel):
    status: str
    code: int
    message: Optional[str] = None
    data: Optional[Dict] = None

class ConversationSessionRequest(BaseModel):
    scenario_id: int

class OpeningLine(BaseModel):
    speaker: str
    text: str
    voice: str

class SessionInfo(BaseModel):
    session_id: str
    scenario_id: int
    user_name: str
    scenario_data: Dict[str, Any]
    conversation_history: List[Dict[str, Any]]
    is_processing: bool

class ConversationSessionResponse(BaseModel):
    status: str
    session_id: str
    session_info: SessionInfo
    opening_line: Optional[OpeningLine] = None

class SessionInfoResponse(BaseModel):
    status: str
    data: SessionInfo
