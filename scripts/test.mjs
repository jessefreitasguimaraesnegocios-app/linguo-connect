import assert from 'node:assert/strict';
import {once} from 'node:events';
import WebSocket from 'ws';
import {createServer} from '../server.mjs';
const server=createServer().listen(0,'127.0.0.1');
await once(server,'listening');
const host='127.0.0.1:'+server.address().port;
const room=crypto.randomUUID();
const clients=[];
const timeout=setTimeout(()=>{throw Error('Tempo esgotado')},8000);
async function join(name,full=false){
 const ws=new WebSocket('ws://'+host+'/api/room');
 clients.push(ws);
 await once(ws,'open');
 ws.id=crypto.randomUUID();
 ws.send(JSON.stringify({op:'join',id:ws.id,room,name}));
 if(full){assert.equal((await once(ws,'close'))[0],1008);return}
 ws.count=(await next(ws)).members.length;
 return ws;
}
async function next(ws){return JSON.parse((await once(ws,'message'))[0])}
try{
 const page=await (await fetch('http://'+host)).text();
 new Function(page.split('<script>')[1].split('</script>')[0]);
 const a=await join('Ana'), b=await join('Beto');
 assert.equal(a.count,1);
 assert.equal(b.count,2);
 for(const [kind,payload,target] of [['chat',{text:'Olá'},'*'],['speech',{text:'Bom dia',lang:'pt-BR'},'*'],['offer',{sdp:'teste'},b.id]]){
  a.send(JSON.stringify({kind,payload,target,name:'Outro'}));
  assert.deepEqual(await next(b),{kind,payload,sender:a.id,name:'Ana'});
 }
 await join('C');await join('D');await join('E',true);
 await Promise.all(clients.filter(c=>c.readyState===1).map(c=>{c.close();return once(c,'close')}));
 assert.equal((await join('Nova')).count,1);
 console.log('PASS: página, salas, chat, transcrição, oferta, limite e reentrada');
}finally{
 clearTimeout(timeout);
 clients.forEach(c=>c.terminate());
 server.close();
}
