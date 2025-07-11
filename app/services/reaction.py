import json
from schemas import ScenarioResponse
from prompts import Prompts
from utils import Logger, Secrets, Pipeline

logger = Logger()
secrets = Secrets()
prompts = Prompts()
pipeline = Pipeline().pipeline

class ReactionService():
    def generate_scenario(self):
        try:
            def callback(response: str):
                try:
                    return json.loads(response.strip())
                except:
                    try:
                        start = response.find('[')
                        end = response.rfind(']') + 1
                        if start != -1 and end > start:
                            return json.loads(response[start:end])
                    except:
                        pass
                return []
            response = pipeline(prompt=prompts.scenario_prompt, callback=callback)
            return ScenarioResponse(status="success", code=200, data=response)
        except Exception as e:
            return ScenarioResponse(status="error", code=400, message=str(e))
