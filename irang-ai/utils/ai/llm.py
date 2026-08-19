from typing import List, Callable, Optional
from openai import OpenAI
from ..secrets import Secrets

secrets = Secrets()

class LLMService:
    def __init__(self):
        self.client = OpenAI(api_key=secrets.openai_key)

    def _inject_prompt(self, chat: List, prompt: str):
        temp = chat.pop() if chat else None
        chat.append({"role": "system", "content": prompt})
        if temp:
            chat.append(temp)

    def _get_response(self, chat: List):
        response = self.client.chat.completions.create(
            model="gpt-4o-mini",
            messages=chat
        )
        return response.choices[0].message.content

    def pipeline(self, chat: List = [], prompt: str = "", callback: Optional[Callable] = None):
        self._inject_prompt(chat, prompt)
        response = self._get_response(chat)
        if callback:
            response = callback(response)
        return response
