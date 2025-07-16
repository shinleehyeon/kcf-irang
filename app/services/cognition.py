import os, random
from schemas.cognition import RandomCardResponse, RandomCardData
from utils.store import JsonHandler

class CognitionService:
    def __init__(self):
        self.cards_json_path = "./asset/cards/cards.json"
        self.cards_base_path = "./asset/cards"

    def get_random_card(self) -> RandomCardResponse:
        try:
            if not os.path.exists(self.cards_json_path):
                return RandomCardResponse(status="error", code=404, message="cards.json not found")

            json_handler = JsonHandler(self.cards_json_path)
            cards_data = json_handler.read()

            if not cards_data:
                return RandomCardResponse(status="error", code=404, message="No cards data found")

            random_card = random.choice(cards_data)

            image_full_path = os.path.join(self.cards_base_path, random_card["image_path"])

            if not os.path.exists(image_full_path):
                return RandomCardResponse(status="error", code=404, message=f"Image file not found: {image_full_path}")

            card_data = RandomCardData(
                image_path=image_full_path,
                label=random_card["label"]
            )

            return RandomCardResponse(
                status="success",
                code=200,
                message="Random card retrieved successfully",
                data=card_data
            )
        except Exception as e:
            return RandomCardResponse(status="error", code=500, message=str(e))
