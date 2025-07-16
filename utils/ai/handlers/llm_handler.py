from typing import Any, List, Dict, AsyncGenerator
from openai import AsyncOpenAI
from utils.logger import Logger

logger = Logger()

class LLMHandler:
    def __init__(self):
        from utils.secrets import Secrets
        secrets = Secrets()
        self.client = AsyncOpenAI(api_key=secrets.openai_key)
        self._prompts = None

    @property
    def prompts(self):
        if self._prompts is None:
            from prompts.prompts import Prompts
            self._prompts = Prompts()
        return self._prompts

    def _build_roleplay_prompt(self, user_name: str, scenario_data: Dict[str, Any]) -> str:
        location = scenario_data.get("location", "")
        situation = scenario_data.get("current_situation", "")
        characters = scenario_data.get("characters", {})

        person1 = characters.get("person1", {})
        person2 = characters.get("person2", {})

        return self.prompts.roleplay_prompt.format(
            user_name=user_name,
            location=location,
            situation=situation,
            person1_name=person1.get("name", ""),
            person1_relationship=person1.get("relationship", ""),
            person2_name=person2.get("name", ""),
            person2_relationship=person2.get("relationship", "")
        )

    def _build_messages(self, user_name: str, scenario_data: Dict[str, Any], conversation_history: List[Dict[str, Any]], user_input: str) -> List[Dict[str, str]]:
        system_prompt = self._build_roleplay_prompt(user_name, scenario_data)

        messages = [
            {"role": "system", "content": system_prompt}
        ]

        for msg in conversation_history[-10:]:
            if msg["role"] in ["user", "assistant"]:
                messages.append({
                    "role": msg["role"],
                    "content": msg["content"]
                })

        messages.append({
            "role": "user",
            "content": user_input
        })

        return messages

    async def generate_response_stream(self, user_name: str, scenario_data: Dict[str, Any], conversation_history: List[Dict[str, Any]], user_input: str) -> AsyncGenerator[str, None]:
        try:
            messages = self._build_messages(user_name, scenario_data, conversation_history, user_input)

            response = await self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                stream=True,
                max_tokens=300,
                temperature=0.7
            )

            async for chunk in response:
                if chunk.choices[0].delta.content:
                    yield chunk.choices[0].delta.content

        except Exception as e:
            logger.error(f"LLM error: {str(e)}")
            yield f"죄송합니다. 오류가 발생했습니다."

    def check_end_flag(self, text: str) -> bool:
        return "[END]" in text

    def remove_end_flag(self, text: str) -> str:
        return text.replace("[END]", "").strip()

    def split_by_words(self, text: str) -> List[str]:
        return text.split()

    def split_by_sentences(self, text: str) -> List[str]:
        if not text:
            return []

        sentence_endings = ['.', '!', '?', '。', '！', '？']

        sentences = []
        current_sentence = ""

        for char in text:
            current_sentence += char
            # 문장 끝을 찾으면 문장 완료
            if char in sentence_endings:
                sentence = current_sentence.strip()
                if sentence:
                    sentences.append(sentence)
                current_sentence = ""

        # 아직 완료되지 않은 문장이 있으면 마지막에 추가
        if current_sentence.strip():
            sentences.append(current_sentence.strip())

        return sentences
