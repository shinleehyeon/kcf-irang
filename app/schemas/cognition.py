from enum import Enum
from typing import Optional
from pydantic import BaseModel

class Emotion(Enum):
    HAPPY = 'happy',
    SAD = 'sad',
    ANGRY = 'angry',
    SURPRISED = 'surprised',
    DISGUSTED = 'disgusted',
    FEARFUL = 'fearful',
    NEUTRAL = 'neutral',

class GetFaceCardResponse(BaseModel):
    status: str
    code: int
    message: Optional[str] = None
    imageUrl: Optional[str] = None
    label: Emotion
