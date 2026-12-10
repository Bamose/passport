import { resolve } from 'node:path';

export type ModelKey = 'detector' | 'embedder' | 'liveness';

export type ModelSpec = {
  name: string;
  version: string;
  file: string;
  url: string;
  sha256: string;
  licence: string;
  source: string;
};

const OPENCV_ZOO =
  'https://media.githubusercontent.com/media/opencv/opencv_zoo/48b10fa505aeb51fbd127fc60a5c660040e823b7/models';
const UNIFACE_WEIGHTS =
  'https://huggingface.co/yakhyo/uniface-weights/resolve/a02a831bd159fd91dc525ee9973e2bc9b684828e';

export const MODELS: Record<ModelKey, ModelSpec> = {
  detector: {
    name: 'opencv-yunet',
    version: '2023mar',
    file: 'face_detection_yunet_2023mar.onnx',
    url: `${OPENCV_ZOO}/face_detection_yunet/face_detection_yunet_2023mar.onnx`,
    sha256: '8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4',
    licence: 'MIT',
    source: 'opencv/opencv_zoo',
  },
  embedder: {
    name: 'opencv-sface',
    version: '2021dec',
    file: 'face_recognition_sface_2021dec.onnx',
    url: `${OPENCV_ZOO}/face_recognition_sface/face_recognition_sface_2021dec.onnx`,
    sha256: '0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79',
    licence: 'Apache-2.0',
    source: 'opencv/opencv_zoo',
  },
  liveness: {
    name: 'minivision-minifasnet-v2',
    version: '2.7_80x80',
    file: 'minifasnet_v2.onnx',
    url: `${UNIFACE_WEIGHTS}/minifasnet_v2.onnx`,
    sha256: 'b32929adc2d9c34b9486f8c4c7bc97c1b69bc0ea9befefc380e4faae4e463907',
    licence: 'Apache-2.0',
    source: 'minivision-ai/Silent-Face-Anti-Spoofing (ONNX export yakhyo)',
  },
};

export const ONNX_ENGINE_VERSION = 'onnx-yunet2023mar-sface2021dec-fasv2';

export const modelsDir = () =>
  process.env.FACE_MODELS_DIR ?? resolve(process.cwd(), 'models');

export const modelPath = (key: ModelKey) =>
  resolve(modelsDir(), MODELS[key].file);
