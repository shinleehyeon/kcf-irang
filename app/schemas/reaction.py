from typing_extensions import Dict
from pydantic import BaseModel
from typing import Optional

class ScenarioResponse(BaseModel):
    status: str
    code: int
    message: Optional[str] = None
    data: Optional[Dict] = None
