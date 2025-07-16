from typing import Optional
from pydantic import BaseModel

class RandomCardData(BaseModel):
    image_path: str
    label: Optional[int]

class RandomCardResponse(BaseModel):
    status: str
    code: int
    message: Optional[str] = None
    data: Optional[RandomCardData] = None

    class Config:
        schema_extra = {
            "example": {
                "status": "success",
                "code": 200,
                "message": "Random card retrieved successfully",
                "data": {
                    "image_path": "./asset/cards/images/img1.jpg",
                    "label": 0
                }
            }
        }
