import base64
from typing import Optional
from openai import AsyncOpenAI
from utils.secrets import Secrets
from utils.logger import Logger

logger = Logger()
secrets = Secrets()

class TTSHandler:
    def __init__(self):
        self.client = AsyncOpenAI(api_key=secrets.openai_key)

    async def text_to_speech(self, text: str, voice: str = "nova") -> Optional[bytes]:
        try:
            if not text.strip():
                return None

            response = await self.client.audio.speech.create(
                model="tts-1",
                voice=voice,
                input=text,
                response_format="mp3"
            )

            audio_data = response.content
            logger.info(f"TTS generated for: {text[:30]}...")

            return audio_data

        except Exception as e:
            logger.error(f"TTS error: {str(e)}")
            return None

    def audio_to_base64(self, audio_data: bytes) -> str:
        return base64.b64encode(audio_data).decode('utf-8')

    async def text_to_speech_base64(self, text: str, voice: str = "nova") -> Optional[str]:
        audio_data = await self.text_to_speech(text, voice)
        if audio_data:
            return self.audio_to_base64(audio_data)
        return None
