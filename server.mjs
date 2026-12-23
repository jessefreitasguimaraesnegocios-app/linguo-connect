import {createReadStream,statSync} from 'node:fs';
import http from 'node:http';
import {pathToFileURL} from 'node:url';
import {WebSocketServer, WebSocket} from 'ws';
import html from './worker/index.js';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function createServer(){
 const rooms=new Map();
 const server=http.createServer((req,res)=>{
  if(req.url.startsWith('/voice/')){
   const path=req.url.split('?')[0];
   if(!/^\/voice\/(?:whisper\/(?:onnx\/)?)?[a-z0-9_][a-z0-9_.-]*\.(?:js|mjs|json|onnx|wasm|gz|wav)$/.test(path)){
    res.writeHead(404);return res.end();
   }
   const file=new URL('.'+path,import.meta.url);
   const stat=statSync(file,{throwIfNoEntry:false});
   if(!stat?.isFile()){res.writeHead(404);return res.end()}
   const type={js:'text/javascript',mjs:'text/javascript',json:'application/json',wasm:'application/wasm',wav:'audio/wav',gz:'application/gzip'}[path.split('.').pop()];
   res.writeHead(200,{'content-type':type||'application/octet-stream','content-length':stat.size,'cache-control':'no-cache'});
   if(req.method==='HEAD')return res.end();
   createReadStream(file).on('error',()=>res.destroy()).pipe(res);return;
  }
  res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','permissions-policy':'camera=(self), microphone=(self), display-capture=(self)'});
  res.end(html);
 });
 const sockets=new WebSocketServer({server,maxPayload:100000,
  verifyClient:({origin,req})=>['/room','/api/room'].includes(req.url)&&(!origin||['http://','https://'].some(prefix=>origin===prefix+req.headers.host))});
 const heartbeat=setInterval(()=>{
  for(const client of sockets.clients){
   if(!client.alive){client.terminate();continue}
   client.alive=false;
   client.ping();
  }
 },15000).unref();
 sockets.on('close',()=>clearInterval(heartbeat));
 sockets.on('connection',socket=>{
  socket.alive=true;
  socket.on('pong',()=>socket.alive=true);
  socket.on('error',()=>socket.terminate());
  let group,room,id,name;
  const timeout=setTimeout(()=>socket.close(1008,'Entrada expirada'),10000);
  function broadcast(data,target='*',exclude=null){
   const message=JSON.stringify(data);
   for(const [key,member] of group){
    if(key===exclude||target!=='*'&&key!==target)continue;
    const client=member.socket;
    if(client.bufferedAmount>1000000)client.terminate();
    else if(client.readyState===WebSocket.OPEN)client.send(message);
   }
  }
  function presence(){
   broadcast({members:Array.from(group,([id,{name}])=>({id,name}))});
  }
  socket.on('close',()=>{
   clearTimeout(timeout);
   if(!group)return;
   group.delete(id);
   if(group.size)presence();
   else rooms.delete(room);
  });
  socket.on('message',raw=>{
   if(socket.readyState!==WebSocket.OPEN)return;
   let b;
   try{b=JSON.parse(raw.toString())}catch{return socket.close(1007,'JSON inválido')}
   if(!group){
    if(b?.op!=='join'||typeof b.room!=='string'||typeof b.id!=='string'||!uuid.test(b.room)||!uuid.test(b.id))return socket.close(1008,'Convite inválido');
    ({room,id}=b);
    const existing=rooms.get(room);
    if(existing?.has(id)||existing?.size>=4)return socket.close(1008,'Sala cheia ou sessão duplicada');
    clearTimeout(timeout);
    name=String(b.name||'Participante').slice(0,50);
    group=existing||new Map();
    rooms.set(room,group);
    group.set(id,{socket,name});
    return presence();
   }
   const {kind,target,payload}=b||{};
   if(kind==='chat'||kind==='speech'){
    if(target!=='*'||typeof payload?.text!=='string'||payload.text.length>2000)return;
    if(kind==='speech'&&!/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(String(payload.lang)))return;
   }else if(!['offer','answer','ice'].includes(kind)||!group.has(target)||!payload)return;
   broadcast({sender:id,name,kind,payload},target,id);
  });
 });
 return server;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const port=Number(process.env.PORT||3000);
 createServer().listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Linguo pronto na porta '+port));
}
