# Python 3.11 슬림 버전을 베이스 이미지로 사용 (3.10-3.12 범위)
FROM python:3.11-slim

# 시스템 패키지 업데이트 및 필요한 패키지 설치
RUN apt-get update && apt-get install -y \
    gcc \
    curl \
    && rm -rf /var/lib/apt/lists/*

# 작업 디렉토리 설정
WORKDIR /app

# pyproject.toml 복사 (캐시 최적화를 위해)
COPY pyproject.toml ./

# pip 업그레이드 및 의존성 설치
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir .

# 애플리케이션 소스 코드 복사
COPY . .

# FastAPI 서버가 사용할 포트 노출
EXPOSE 8000

# 보안을 위해 non-root 유저 생성 및 사용
RUN useradd --create-home --shell /bin/bash app && \
    chown -R app:app /app
USER app

# 환경변수 설정
ENV PYTHONPATH=/app \
    PYTHONUNBUFFERED=1

# FastAPI 서버 실행
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
