import { cpSync, mkdirSync, existsSync } from 'node:fs';
const source = new URL('../node_modules/@mediapipe/tasks-vision/wasm/', import.meta.url);
const destination = new URL('../public/wasm/', import.meta.url);
if (!existsSync(source)) throw new Error('MediaPipe WASM missing; run npm install first.');
mkdirSync(destination, { recursive: true });
cpSync(source, destination, { recursive: true });
