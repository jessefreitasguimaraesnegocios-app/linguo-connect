// One active recognizer per tab. A change of engine cancels any pending audio.
export function createRecognizer(engine, lang, onText, onError) {
 let closed=false, worker, model, recognizer, rejectLoad, pending=0;
 const language=lang.split('-')[0];
 function fail(error){
  if(!closed) onError(error?.message || String(error));
 }
 function emit(text){
  if(!closed && text?.trim()) onText(text.trim());
 }
 function stop(){
  if(closed)return;
  closed=true;
  rejectLoad?.(new Error('Cancelado'));
  worker?.terminate();
  recognizer?.remove();
  model?.worker?.terminate();
 }
 async function load(){
  let timeout;
  try{
   await new Promise((resolve,reject)=>{
    rejectLoad=reject;
    timeout=setTimeout(()=>reject(Error('Tempo esgotado ao carregar o modelo')),90000);
    if(engine==='vosk'){
     if(language!=='pt')throw Error('O Vosk disponível reconhece português. Selecione Whisper para este idioma.');
     const setup=()=>{
      if(closed)return;
      try{
       model=new window.Vosk.Model(location.origin+'/voice/vosk-pt.tar.gz',-1);
       model.worker.onerror=e=>reject(Error(e.message));
       model.on('error',()=>reject(Error('Falha ao iniciar Vosk')));
       model.on('load',m=>m.result?resolve():reject(Error('Modelo Vosk indisponível')));
      }catch(e){reject(e)}
     };
     if(window.Vosk)return setup();
     const script=document.createElement('script');
     script.src='/voice/vosk.js';
     script.onload=setup;
     script.onerror=()=>reject(Error('Não foi possível abrir Vosk'));
     document.head.append(script);
    }else{
     worker=new Worker('/voice/whisper-worker.js',{type:'module'});
     worker.onerror=e=>rejectLoad?reject(Error(e.message)):fail(e);
     worker.onmessage=({data})=>{
      if(data.ready)return resolve();
      if(data.error)return rejectLoad?reject(Error(data.error)):fail(data.error);
      pending--;
      emit(data.text);
     };
    }
   });
  }finally{clearTimeout(timeout);rejectLoad=null}
  if(closed)return;
  if(model){
   recognizer=new model.KaldiRecognizer(16000);
   recognizer.on('result',m=>emit(m.result.text));
   recognizer.on('error',()=>fail('Erro ao reconhecer a fala'));
   recognizer.acceptWaveformFloat(new Float32Array(4000),16000);
  }
 }
 function accept(samples){
  if(!closed)recognizer?.acceptWaveformFloat(samples,16000);
 }
 function finish(frames){
  if(closed)return;
  if(recognizer){recognizer.retrieveFinalResult();return}
  if(pending>=4)return fail('O Whisper não acompanhou a fala. Reative a tradução ou escolha Vosk para português.');
  const audio=new Float32Array(frames.reduce((n,x)=>n+x.length,0));
  let offset=0;
  for(const x of frames){audio.set(x,offset);offset+=x.length}
  pending++;
  worker.postMessage({audio,language},[audio.buffer]);
 }
 return {load,accept,finish,stop};
}

export function listen(stream, engine, lang, onText, onError){
 const ctx=new AudioContext({sampleRate:16000});
 const recognizer=createRecognizer(engine,lang,onText,onError);
 let node,closed=false;
 const ready=Promise.all([ctx.resume(),recognizer.load()]).then(()=>{
  if(closed)return;
  const source=ctx.createMediaStreamSource(stream);
  node=ctx.createScriptProcessor(1024,1,1);
  let frames=[],quiet=0,speaking=false;
  node.onaudioprocess=e=>{
   if(closed)return;
   const frame=e.inputBuffer.getChannelData(0).slice();
   const rms=Math.sqrt(frame.reduce((sum,x)=>sum+x*x,0)/frame.length);
   frames.push(frame);
   if(rms>0.012){
    if(!speaking)for(const previous of frames.slice(0,-1))recognizer.accept(previous);
    speaking=true;quiet=0;
   }else if(!speaking){
    if(frames.length>5)frames.shift();
    return;
   }else quiet++;
   recognizer.accept(frame);
   if(quiet>=11||frames.length>=235){
    recognizer.finish(frames);
    frames=[];quiet=0;speaking=false;
   }
  };
  source.connect(node);node.connect(ctx.destination);
 });
 return {ready,stop(){
  if(closed)return;
  closed=true;
  if(node){node.onaudioprocess=null;node.disconnect()}
  recognizer.stop();ctx.close();
 }};
}
