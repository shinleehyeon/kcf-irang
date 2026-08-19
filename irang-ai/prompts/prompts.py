from utils import JsonHandler

class Prompts(JsonHandler):
    def __init__(self):
        super().__init__("./prompts/prompts.json", {})
        prompts = self.read()
        self.scenario_prompt = prompts.get("scenario", "")
        self.roleplay_prompt = prompts.get("roleplay", "")
