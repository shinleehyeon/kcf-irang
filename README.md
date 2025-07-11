# 2025 PARA SSF Backend

AI 기반 개인화 음악 플레이리스트 생성 서비스

## 🚀 Quick Start

### 1. 저장소 클론

```bash
git clone https://github.com/sunrin-para/2025-PARA-SSF-backend.git
cd 2025-PARA-SSF-backend
```

### 2. Poetry 설치 (필요한 경우)

**macOS/Linux:**

```bash
curl -sSL https://install.python-poetry.org | python3 -

# 또는 pipx 사용
brew install pipx
pipx install poetry
```

**Windows:**

```powershell
# PowerShell에서 실행
(Invoke-WebRequest -Uri https://install.python-poetry.org -UseBasicParsing).Content | py -

# 또는 pipx 사용
pip install pipx
pipx install poetry
```

### 3. 의존성 설치

**macOS/Linux:**

```bash
# Python 환경 설정
poetry env use python3.10

# 패키지 설치
poetry install
```

**Windows:**

```powershell
# Python 환경 설정
poetry env use python

# 패키지 설치
poetry install
```

### 4. 환경변수 설정

**macOS/Linux:**

```bash
# .env 파일 생성
touch .env
```

**Windows:**

```powershell
# .env 파일 생성
New-Item .env -ItemType File
# 또는
echo. > .env
```

`.env` 파일에 다음 내용 추가:

```env
OPENAI_KEY=your_openai_api_key_here
SPOTIFY_ID=your_spotify_client_id_here
SPOTIFY_SECRET=your_spotify_client_secret_here
```

### 5. 서버 실행

```bash
# Poetry 가상환경에서 실행
poetry run uvicorn main:app --reload --host 0.0.0.0 --port 8000

# 또는 Poetry shell 활성화 후 실행
poetry shell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
