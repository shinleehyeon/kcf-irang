from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from services.cognition import CognitionService
from schemas.cognition import RandomCardResponse

router = APIRouter(
    prefix="/cognition",
    tags=["cognition"],
    responses={404: {"description": "Not found"}},
)

cognition_service = CognitionService()

@router.get("/random-card", response_model=RandomCardResponse)
async def get_random_card():
    return cognition_service.get_random_card()

@router.get("/random-card/image")
async def get_random_card_image():
    try:
        response = cognition_service.get_random_card()
        if response.status != "success":
            raise HTTPException(status_code=response.code, detail=response.message)

        return FileResponse(
            path=response.data.image_path,
            media_type="image/jpeg",
            headers={"X-Card-Label": str(response.data.label)}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
