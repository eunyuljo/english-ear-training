#!/usr/bin/env bash
# Downloads the Kokoro voice model (~320 MB) and, for --check, the Whisper base.en model.
set -euo pipefail
cd "$(dirname "$0")/.." && mkdir -p models && cd models
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d kokoro-en-v0_19 ] || curl -L "$B/tts-models/kokoro-en-v0_19.tar.bz2" | tar xj
[ -d sherpa-onnx-whisper-base.en ] || curl -L "$B/asr-models/sherpa-onnx-whisper-base.en.tar.bz2" | tar xj
