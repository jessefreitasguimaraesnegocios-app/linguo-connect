import {env,pipeline} from './transformers.js';
env.allowLocalModels=true;
env.allowRemoteModels=false;
env.localModelPath=location.origin+'/voice/';
env.backends.onnx.wasm.wasmPaths=location.origin+'/voice/';
env.backends.onnx.wasm.numThreads=1;
export async function load(){
 const transcribe=await pipeline('automatic-speech-recognition','whisper',{dtype:'q8',device:'wasm'});
 return async ({audio,language})=>(await transcribe(audio,{language,task:'transcribe',max_new_tokens:90})).text.trim();
}
if(typeof document==='undefined'){
 load().then(recognize=>{
  self.onmessage=async({data})=>{
   try{postMessage({text:await recognize(data)})}catch(e){postMessage({error:e.message})}
  };
  postMessage({ready:true});
 }).catch(e=>postMessage({error:e.message}));
}
