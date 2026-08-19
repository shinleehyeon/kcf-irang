<div align="center">

<img src="docs/assets/cover.png" width="100%" alt="ASD 아동 감정 발달 훈련 앱 마음이랑" />

<br/>

<h1>마음이랑</h1>

<p>표정과 목소리로 감정을 배우는, ASD 아동을 위한 감정 발달 훈련 앱</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-15.3.5-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
</p>

</div>

---

## 소개

'감정을 배운다'는 추상적인 목표를, ASD 아동이 부담 없이 따라올 수 있도록 단계별로 구조화한 감정 발달 훈련 서비스입니다.

**감정 인식 → 목소리로 표현 → 표정으로 표현**이라는 3단계 흐름으로 학습을 설계하고, 각 단계를 퀴즈 형태로 풀며 자연스럽게 능력을 키우는 기능 중심의 UI/UX를 구현했습니다. '마음이랑' 캐릭터가 학습 과정을 안내하고 격려해, 아이가 끝까지 흥미를 잃지 않도록 설계했습니다.

**핵심 학습 흐름**

1. 표정 인식 퀴즈로 감정을 알아차리는 연습
2. 음성 기반 감정 표현 훈련
3. 카메라를 활용한 표정 표현 훈련
4. 출석 체크로 꾸준한 학습 참여 유도

## 프로젝트 구조

```
kcf-irang/
├─ irang-app/            # 아동용 감정 학습 앱 (Next.js)
│  └─ src/
│     ├─ app/
│     │  ├─ home/         # 홈 · 학습 로드맵
│     │  ├─ learning/      # 감정 학습 단계 (stage1~3)
│     │  ├─ attendance/     # 출석 체크
│     │  ├─ login/         # 로그인
│     │  └─ api/            # 인증 · 출석 · 학습 API 라우트
│     ├─ widgets/           # 출석 위젯 등 도메인 단위 UI
│     ├─ components/        # 학습 단계별 컴포넌트
│     └─ shared/            # 공통 UI · lib · config
├─ irang-dashboard/       # 보호자/교사용 대시보드
├─ irang-backend/         # 백엔드 API 서버
├─ image-classifier/      # 표정 인식 · 이미지 분류 모델
└─ irang-ai/               # AI 감정 분석 · 학습 로직
```

## 시작하기

```bash
cd irang-app
yarn install
yarn dev
```

[http://localhost:3000](http://localhost:3000) 에서 결과를 확인할 수 있습니다.
