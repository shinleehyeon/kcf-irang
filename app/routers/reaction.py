from fastapi import APIRouter, HTTPException
from schemas import ScenarioResponse
from services import ReactionService

router = APIRouter(
    prefix="/api/reaction",
    tags=["Reaction"],
    responses={
        404: {"description": "Not found"}
    }
)

reaction_service = ReactionService()

@router.post("/generate-scenario", response_model=ScenarioResponse)
async def get_functions():
    try:
        response = reaction_service.generate_scenario()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
