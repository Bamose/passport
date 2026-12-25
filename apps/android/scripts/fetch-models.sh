#!/usr/bin/env bash
set -euo pipefail

target="$(cd "$(dirname "$0")/.." && pwd)/app/src/main/assets/models"
zoo=https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models
uniface=https://huggingface.co/yakhyo/uniface-weights/resolve/a02a831bd159fd91dc525ee9973e2bc9b684828e
cached="${1:-}"

fetch() {
  local name="$1" sha="$2" url="$3" source="$4"
  if [ -f "$target/$name" ] && echo "$sha  $target/$name" | shasum -a 256 -c - >/dev/null 2>&1; then
    echo "ready $name"
    return
  fi
  if [ -n "$cached" ] && [ -f "$cached/$source" ]; then
    cp "$cached/$source" "$target/$name.part"
  else
    curl -fL --retry 3 "$url" -o "$target/$name.part"
  fi
  echo "$sha  $target/$name.part" | shasum -a 256 -c -
  mv -f "$target/$name.part" "$target/$name"
}

mkdir -p "$target"
fetch yunet.onnx 8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4 \
  "$zoo/face_detection_yunet/face_detection_yunet_2023mar.onnx" face_detection_yunet_2023mar.onnx
fetch sface.onnx 0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79 \
  "$zoo/face_recognition_sface/face_recognition_sface_2021dec.onnx" face_recognition_sface_2021dec.onnx
fetch minifasnet_v2.onnx b32929adc2d9c34b9486f8c4c7bc97c1b69bc0ea9befefc380e4faae4e463907 \
  "$uniface/minifasnet_v2.onnx" minifasnet_v2.onnx
