import assert from 'node:assert/strict';
import {createServer} from '../dist/server.mjs';
import html from '../dist/worker/index.js';
assert.equal(typeof createServer,'function');
new Function(html.split('<script>')[1].split('</script>')[0]);
console.log('Servidor e cliente válidos');
for(const file of ['recognition.js','whisper-worker.js','transformers.js','vosk.js','vosk-pt.tar.gz','whisper/onnx/encoder_model_quantized.onnx','whisper/onnx/decoder_model_merged_quantized.onnx','ort-wasm-simd-threaded.jsep.wasm','sample.wav']){
 const {stat}=await import('node:fs/promises');
 assert.ok((await stat(new URL('../dist/voice/'+file,import.meta.url))).size>0,file);
}
console.log('Arquivos de reconhecimento presentes');
