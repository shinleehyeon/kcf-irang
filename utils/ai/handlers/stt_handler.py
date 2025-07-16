from typing import Optional
from openai import AsyncOpenAI
from utils.secrets import Secrets
from utils.logger import Logger

logger = Logger()
secrets = Secrets()

class STTHandler:
    def __init__(self):
        self.client = AsyncOpenAI(api_key=secrets.openai_key)

    async def transcribe_audio(self, audio_data: bytes, format: str = "webm", language: str = "ko") -> Optional[str]:
        try:
            if len(audio_data) < 1000:
                logger.warning(f"Audio data too small: {len(audio_data)} bytes")
                return None

            if not self._is_valid_audio_data(audio_data):
                logger.error("Invalid audio data format")
                return None

            import tempfile
            import os

            # 포맷에 따른 확장자 결정
            if format == "webm" or "webm" in str(format):
                suffix = ".webm"
            elif format == "mp4" or "mp4" in str(format):
                suffix = ".mp4"
            elif format == "wav" or "wav" in str(format):
                suffix = ".wav"
            else:
                suffix = ".webm"

            with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp_file:
                tmp_file.write(audio_data)
                tmp_file.flush()

                logger.info(f"Audio file created: {tmp_file.name}, size: {len(audio_data)} bytes, format: {suffix}")

                try:
                    with open(tmp_file.name, 'rb') as audio_file:
                        response = await self.client.audio.transcriptions.create(
                            model="whisper-1",
                            file=audio_file,
                            language=language
                        )

                    transcribed_text = response.text.strip()
                    logger.info(f"STT success: {transcribed_text[:50]}...")

                    return transcribed_text if transcribed_text else None

                finally:
                    try:
                        os.unlink(tmp_file.name)
                    except Exception as e:
                        logger.warning(f"Failed to delete temp file: {e}")

        except Exception as e:
            logger.error(f"STT error: {str(e)}")
            return None

    def _is_valid_audio_data(self, audio_data: bytes) -> bool:
        if len(audio_data) < 100:
            return False

        if audio_data.startswith(b'\x1a\x45\xdf\xa3'):
            return True

        if b'ftyp' in audio_data[:20]:
            return True

        if audio_data.startswith(b'RIFF') and b'WAVE' in audio_data[:20]:
            return True

        if audio_data.startswith(b'OggS'):
            return True

        logger.warning(f"Unknown audio format, first 20 bytes: {audio_data[:20]}")
        return True

    async def transcribe_realtime(self, audio_data: bytes, format: str = "webm") -> Optional[str]:
        if len(audio_data) < 5000:
            return None

        return await self.transcribe_audio(audio_data, format)
