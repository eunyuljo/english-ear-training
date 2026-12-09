# AWS 영어 귀트기

AWS 강의를 영어로 알아듣기 위한 듣기 연습 웹앱입니다. 빌드 없이 `docs/` 폴더를 그대로 열면 동작하는 정적 사이트입니다.

## 기능

- **수업 14개**: 기초 6개(강의 진행 표현, S3, EC2, IAM, VPC, Auto Scaling), 실전 4개, 심화 4개(대화형 포함)
- **5단계 학습**: 듣기(내용 문제) → 읽기(핵심 표현과 연음 설명) → 받아쓰기(빈칸 / 문장 전체) → 따라하기(자동 반복) → 다시 듣기
- **소리 구별**: can/can't, fifteen/fifty처럼 헷갈리는 문장 12쌍
- **복습**: 틀린 문장이 자동으로 모이고, 맞히면 빠짐
- **속도 조절**: 0.7 / 0.85 / 1 / 1.2배 (음 높이 유지)
- 진도는 브라우저 `localStorage`에 저장

## 로컬 실행

```bash
cd docs && python3 -m http.server 8000
# http://localhost:8000
```

## 구조

```
docs/
  index.html      앱 화면과 로직
  lessons.js      기초 수업 데이터
  lessons2.js     실전·심화 수업과 소리 구별 데이터
  peaks*.js       파형 데이터 (자동 생성)
  audio/          문장별 MP3 (자동 생성)
scripts/
  download_models.sh  음성 모델 다운로드
  generate_audio.py   MP3와 파형 생성
```

## 수업 추가하기

1. `docs/lessons2.js`에 수업을 추가합니다. 문장마다 `[대괄호]`로 받아쓰기 빈칸을 정확히 한 군데 표시합니다.
2. 음성을 다시 만듭니다.

```bash
pip install -r requirements.txt   # ffmpeg도 필요합니다
./scripts/download_models.sh
python scripts/generate_audio.py --check
```

`--check`는 Whisper로 음성을 다시 받아 적어서, 원문과 다르게 들리는 문장을 출력합니다.

## 음성

오픈소스 TTS 모델 [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (v0.19, Apache 2.0)를 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)로 실행해 미리 만든 AI 음성입니다.
