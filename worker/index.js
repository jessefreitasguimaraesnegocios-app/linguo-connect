const html = String.raw`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Linguo — Conversas sem fronteiras</title>
<style>
:root{font-family:Inter,system-ui,-apple-system,sans-serif;color:#ebedf6;background:#0b0e16;--panel:#111622;--line:#252b3a;--muted:#9ca6ba;--accent:#a5edbd;--blue:#899bff}*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit}button{cursor:pointer;color:inherit;border:0}button:disabled{opacity:.45;cursor:not-allowed}a{color:var(--accent)}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.layout{display:grid;grid-template-columns:242px minmax(0,1fr);min-height:100vh}.sidebar{border-right:1px solid var(--line);padding:28px 18px;display:flex;flex-direction:column;gap:25px;background:#0d111b}.logo{display:flex;align-items:center;gap:11px;font-size:25px;font-weight:800;letter-spacing:-1px;padding:0 10px}.mark{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:var(--accent);color:#12271b;font-weight:900}.logo small{font-size:10px;letter-spacing:2px;color:var(--muted);display:block;font-weight:500}.nav{display:grid;gap:5px}.sectionLabel{font-size:11px;letter-spacing:1.7px;color:#7c879e;font-weight:700;padding:0 12px;margin-bottom:9px}.nav button{background:transparent;text-align:left;padding:13px;border-radius:10px;display:flex;gap:12px;align-items:center;color:#abb4c7;font-size:15px}.nav button.active{background:#202b30;color:var(--accent);font-weight:650}.nav button:hover,.secondary:hover{background:#262e40}.sideFoot{margin-top:auto}.profile{display:flex;gap:12px;align-items:center;padding:13px 8px;border-top:1px solid var(--line)}.avatar{height:38px;width:38px;border-radius:50%;background:#393a63;display:grid;place-items:center;color:#d6d6ff;font-weight:bold;flex-shrink:0}.main{padding:26px 32px 50px;max-width:1600px;width:100%;margin:auto;align-self:start}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px}.top .right{display:flex;gap:10px;align-items:center}.muted{color:var(--muted)}.small{font-size:13px}.pill{border:1px solid #355b43;background:#182b22;color:#b8e9c5;border-radius:40px;padding:7px 12px;font-size:12px}.hero{min-height:275px;border:1px solid #34423e;border-radius:22px;background:radial-gradient(ellipse at 95% 12%,#2b5145 0,transparent 55%),linear-gradient(110deg,#182322,#151b2d);padding:34px 34px;display:flex;align-items:center;justify-content:space-between;overflow:hidden;gap:20px}.hero h1{font-size:clamp(33px,4vw,56px);line-height:1.04;letter-spacing:-2.4px;margin:12px 0;max-width:590px}.hero h1 span{color:var(--accent)}.hero p{max-width:520px;color:#acb9c5;line-height:1.65;margin:0 0 24px}.primary,.secondary,.danger{border-radius:10px;padding:12px 17px;font-size:14px;font-weight:650;display:inline-flex;justify-content:center;align-items:center;gap:8px}.primary{background:var(--accent);color:#102219}.primary:hover{background:#c0f8d0}.secondary{background:#1c2434;border:1px solid #30394b;color:#dce3f5}.danger{background:#e05060;color:white}.actions{display:flex;gap:9px;flex-wrap:wrap}.globe{flex:0 0 255px;height:224px;position:relative;display:grid;place-items:center}.orb{width:184px;height:184px;border-radius:50%;border:1px solid #77c39b;background:radial-gradient(circle at 40% 35%,#37674f,#142c30 67%);box-shadow:0 0 65px #79e9ad25,inset 0 0 30px #89e9bf33;display:grid;place-items:center;position:relative;overflow:hidden}.orb:before{content:"";position:absolute;inset:11px 40px;border:1px solid #83bd9c;border-radius:50%}.orb:after{content:"";position:absolute;inset:41px 0;border-top:1px solid #83bd9c;border-bottom:1px solid #83bd9c;border-radius:50%}.orb span{font-size:44px;color:#d6ffde;z-index:2}.bubble{position:absolute;border:1px solid #658374;background:#1c3030;padding:10px 15px;border-radius:11px;font-size:13px;box-shadow:0 12px 30px #0005;z-index:3}.b1{left:0;top:27px}.b2{right:0;bottom:24px}.titleRow{display:flex;justify-content:space-between;align-items:center;margin:27px 0 14px;gap:10px}h2{font-size:20px;margin:0;letter-spacing:-.5px}h3{margin:0;font-size:17px}p{line-height:1.5}.quick{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.tile,.panel{border:1px solid var(--line);background:var(--panel);border-radius:15px;padding:19px}.tile{text-align:left;display:flex;flex-direction:column;gap:10px;min-height:140px}.tile:hover{border-color:#728e89;background:#182124}.tile strong{font-size:16px}.tile span:last-child{color:var(--muted);font-size:13px;line-height:1.5}.tileicon{width:43px;height:43px;display:grid;place-items:center;border-radius:12px;background:#273745;color:#b5d0ee;font-size:22px}.mint{background:#223b30;color:#a8e9bb}.violet{background:#302d46;color:#bec4ff}.bottom{display:grid;grid-template-columns:1.4fr 1fr;gap:15px;margin-top:17px}.panel h3{margin-bottom:12px}.empty{padding:26px 10px;text-align:center;color:var(--muted);font-size:14px;border:1px dashed #303747;border-radius:11px}.listrow{display:flex;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)}.listrow:last-child{border:0}.listrow .grow,.grow{flex:1;min-width:0}.listrow strong{overflow-wrap:anywhere}.mini{padding:7px 11px;border-radius:8px;background:#252e41;font-size:12px}.input,input,select,textarea{border:1px solid #343e53;background:#0d121e;border-radius:9px;padding:12px;color:#eff1f9;width:100%;min-width:0}label{display:block;color:#b9c2d2;font-size:14px;margin:12px 0 6px}.view{display:none}.view.active{display:block}.heading{margin:8px 0 22px}.heading h1{font-size:32px;letter-spacing:-1px;margin:0 0 7px}.meetgrid{display:grid;grid-template-columns:1fr 310px;gap:15px}.videos{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;min-height:280px}.videoBox{position:relative;background:radial-gradient(ellipse at 50% 40%,#30384e,#161c2a);min-height:240px;border-radius:14px;overflow:hidden;display:grid;place-items:center;border:1px solid #333a4d}.videoBox video{position:absolute;width:100%;height:100%;object-fit:cover}.videoBox .avatar{width:85px;height:85px;font-size:30px}.videoBox .name{position:absolute;bottom:12px;left:12px;padding:6px 10px;background:#0b101bd9;border-radius:7px;font-size:12px;z-index:1}.controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:15px 0}.controls button{min-width:50px}.chatlog{height:250px;overflow:auto;display:flex;flex-direction:column;gap:9px;padding:6px 0}.message{padding:10px;background:#202a3a;border-radius:9px;overflow-wrap:anywhere;font-size:14px}.message small{color:#a5b3c9;display:block;margin-bottom:4px}.chatForm{display:flex;gap:6px;margin-top:10px}.notice{font-size:13px;color:#c2cbd9;background:#20293a;padding:12px;border-radius:9px;line-height:1.5}.captionBox{padding:12px;border:1px solid #34423d;border-radius:10px;color:var(--accent);margin-top:10px;min-height:53px}.toast{position:fixed;bottom:20px;right:20px;background:#293a34;color:#d7ffe2;border:1px solid #4f8061;padding:14px 18px;border-radius:11px;max-width:90vw;z-index:10;display:none}.modal{position:fixed;inset:0;background:#080d18cc;z-index:20;display:none;align-items:center;justify-content:center;padding:20px}.modal.open{display:flex}.modalcontent{width:min(100%,470px);padding:25px;background:#171e2d;border:1px solid #414b60;border-radius:18px;max-height:90vh;overflow:auto}.modalcontent h2{margin:0 0 10px}.modalcontent .actions{margin-top:20px}.icon{width:19px;height:19px;vertical-align:middle;display:inline-block;flex-shrink:0}.mobile{display:none}.kbd{font:12px monospace;color:#a9bacb;overflow-wrap:anywhere}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:15px}.settings{max-width:760px}.settings .panel{margin-bottom:15px}.settings li{margin:9px 0;line-height:1.5}.textbtn{background:transparent;color:var(--accent);font-size:14px}.status{white-space:normal}.inline{display:flex;align-items:center;gap:8px}.inline input{width:auto}.warn{color:#eed7a2}.meetingBar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:15px}.roomList{display:grid;gap:9px}.navline{display:flex;align-items:center;gap:10px}
@media(max-width:1000px){.layout{grid-template-columns:190px 1fr}.sidebar{padding:23px 12px}.main{padding:22px}.globe{flex-basis:180px;transform:scale(.8)}.meetgrid{grid-template-columns:1fr}.bottom{grid-template-columns:1fr}.hero{padding:25px}}@media(max-width:690px){.layout{display:block}.sidebar{border:0;border-bottom:1px solid var(--line);padding:12px;gap:9px}.logo{font-size:23px}.nav{display:flex;overflow-x:auto;gap:4px}.nav button{white-space:nowrap;font-size:13px;padding:9px}.sectionLabel,.sideFoot{display:none}.main{padding:18px 13px}.top{margin-bottom:16px}.top .right .pill{display:none}.hero{padding:25px 20px;min-height:0}.hero h1{font-size:35px;letter-spacing:-1.4px}.globe{display:none}.quick{grid-template-columns:1fr}.tile{min-height:0;display:grid;grid-template-columns:43px 1fr;align-items:center;gap:6px 12px}.tileicon{grid-row:span 2}.grid2{grid-template-columns:1fr}.videos{grid-template-columns:1fr}.top .muted{font-size:12px}}
</style></head><body>
<div class="layout"><aside class="sidebar"><div class="logo"><div class="mark">L</div><div>linguo<span style="color:var(--accent)">.</span><small>CONNECT</small></div></div><div><div class="sectionLabel">ESPAÇO DE TRABALHO</div><nav class="nav" id="nav"></nav></div><div class="sideFoot"><div class="notice" style="margin-bottom:16px">Tradução experimental<br><span class="small muted">A disponibilidade varia por navegador.</span></div><div class="profile"><div class="avatar" id="profileAvatar">V</div><div class="grow"><strong id="profileName">Você</strong><div class="small muted">Seu perfil local</div></div><button class="textbtn" onclick="profile()">Editar</button></div></div></aside>
<main class="main"><div class="top"><div class="muted small" id="crumb">Visão geral / Início</div><div class="right"><span class="pill">● Plataforma web</span><button class="secondary" onclick="profile()">Meu perfil</button></div></div>
<section id="home" class="view active"><div class="hero"><div><div class="small" style="color:var(--accent);font-weight:650">O mundo em uma conversa</div><h1>Fale sua língua.<br><span>Conecte-se com todos.</span></h1><p>Encontre pessoas, faça reuniões e converse em outro idioma com tradução de voz experimental.</p><div class="actions"><button class="primary" onclick="newRoom(true)">▣ Nova reunião</button><button class="secondary" onclick="joinDialog()">Entrar com link</button></div></div><div class="globe"><div class="orb"><span>◎</span></div><div class="bubble b1">🇧🇷 Olá, tudo bem?</div><div class="bubble b2">🇺🇸 Hello, how are you?</div></div></div>
<div class="titleRow"><h2>Comece agora</h2></div><div class="quick"><button class="tile" onclick="newRoom(false)"><span class="tileicon mint">☎</span><strong>Chamada de voz</strong><span>Converse sem ligar a câmera.</span></button><button class="tile" onclick="newRoom(true)"><span class="tileicon">▣</span><strong>Videochamada</strong><span>Crie uma sala compartilhável.</span></button><button class="tile" onclick="scheduleDialog()"><span class="tileicon violet">▦</span><strong>Agendar reunião</strong><span>Organize seu próximo encontro.</span></button></div>
<div class="bottom"><div class="panel"><div class="titleRow" style="margin:0 0 12px"><h3>Próximas reuniões</h3><button class="textbtn" onclick="show('agenda')">Ver agenda</button></div><div id="homeAgenda"></div></div><div class="panel"><div class="titleRow" style="margin:0 0 12px"><h3>Contatos</h3><button class="textbtn" onclick="show('friends')">Ver todos</button></div><div id="homeFriends"></div></div></div>
</section>
<section id="rooms" class="view"><div class="heading"><h1>Minhas salas</h1><span class="muted">Crie uma sala ou entre usando um convite.</span></div><div class="actions"><button class="primary" onclick="newRoom(true)">Nova sala</button><button class="secondary" onclick="joinDialog()">Entrar com link</button></div><div class="panel" style="margin-top:18px" id="roomHistory"></div></section>
<section id="friends" class="view"><div class="heading"><h1>Contatos</h1><span class="muted">Salve o nome e compartilhe o link da sala quando quiser conversar.</span></div>
<div class="panel"><form id="contactForm" class="actions" onsubmit="addContact(event)">
<input id="contactName" aria-label="Nome do contato" placeholder="Nome do contato" autocomplete="off" required maxlength="80" style="flex:1 1 170px;min-width:0">
<button class="primary" type="submit">Adicionar</button></form>
<div id="friendsList" style="margin-top:12px"></div></div><p class="small muted">Contatos salvos apenas neste navegador.</p></section>
<section id="agenda" class="view"><div class="heading"><h1>Agenda</h1><span class="muted">Reuniões e convites salvos neste dispositivo.</span></div><button class="primary" onclick="scheduleDialog()">Agendar reunião</button><div class="panel" style="margin-top:18px" id="agendaList"></div></section>
<section id="chat" class="view"><div class="heading"><h1>Mensagens</h1><span class="muted">Converse com os participantes de uma sala.</span></div><div class="panel"><p id="chatIntro">Entre em uma sala para usar o chat compartilhado em tempo real.</p><div class="actions"><button class="primary" onclick="session?show('meeting'):newRoom(false)">Abrir conversa</button><button class="secondary" onclick="joinDialog()">Entrar em conversa</button></div></div></section>
<section id="meeting" class="view"><div class="meetingBar"><div><h2 id="meetingTitle">Sala de conversa</h2><span class="small muted" id="meetingStatus">Conectando...</span></div><div class="actions"><button class="secondary" onclick="copyInvite()">Copiar convite</button><button class="danger" onclick="leave()">Sair</button></div></div><div class="meetgrid"><div><div id="videos" class="videos"></div><div class="controls"><button class="secondary" id="micBtn" onclick="toggleMedia('audio')">Mic</button><button class="secondary" id="camBtn" onclick="toggleMedia('video')">Câmera</button><button class="secondary" onclick="shareScreen()">Tela</button><button class="secondary" onclick="copyInvite()">+ Convidar</button></div><div class="captionBox" id="caption">As legendas e traduções aparecerão aqui.</div><p class="small muted" id="mediaNote"></p></div><div class="panel"><h3>Idiomas e tradução</h3><label for="roomEngine">Reconhecimento de voz</label><select id="roomEngine" onchange="chooseEngine(this.value)"><option value="whisper">Whisper Tiny · Multilíngue</option><option value="vosk">Vosk · Português</option></select><p class="small muted" id="engineStatus" role="status"></p><label for="spoken">Eu falo</label><select id="spoken"></select><label>Quero ouvir em</label><select id="listen"></select><p id="providerNote" class="small muted"></p><label class="inline"><input type="checkbox" id="translate" onchange="translationChanged()"> Ativar tradução experimental</label><label class="inline"><input type="checkbox" id="translatedOnly" onchange="updateRemoteAudio()"> Preferir somente voz traduzida</label><div class="notice" id="translationStatus">Áudio original ativo. A tradução usa reconhecimento de voz, texto e síntese no navegador; pode haver atraso.</div><div class="titleRow"><h3>Chat da sala</h3></div><div class="chatlog" id="messages"></div><form class="chatForm" onsubmit="sendChat(event)"><input id="message" placeholder="Digite uma mensagem" maxlength="1500" required><button class="primary" type="submit">Enviar</button></form></div></div></section>
<section id="settings" class="view settings"><div class="heading"><h1>Configurações e infraestrutura</h1><span class="muted">Recursos ativos e requisitos para produção.</span></div><div class="panel"><h3>Transcrição local</h3><label for="settingsEngine">Reconhecimento de voz</label><select id="settingsEngine" onchange="chooseEngine(this.value)"><option value="whisper">Whisper Tiny · Multilíngue</option><option value="vosk">Vosk · Português</option></select><p class="small muted">A escolha fica salva neste navegador. Troque entre frases para não interromper a transcrição atual.</p><button class="secondary" id="tryEngine" onclick="previewEngine()">Testar com frase em português</button><p id="enginePreview" role="status" class="small muted">Usa uma amostra de voz sem abrir o microfone.</p></div><div class="panel"><h3>Tradução de voz experimental</h3><p class="muted">Por padrão, o Scoop LibreTranslate recebe o texto das frases para tradução. O áudio é reconhecido neste dispositivo. O servidor público pode ficar indisponível. Evite conteúdo sensível.</p><button class="secondary" onclick="testVoice()">Testar tradução e voz</button>
<p class="small muted" id="diagnostic" aria-live="polite">Teste com uma frase de exemplo nos idiomas da sala. O navegador pode baixar modelos. Se houver um servidor salvo, ele receberá a frase.</p><label for="endpoint">Servidor LibreTranslate</label><input id="endpoint" placeholder="https://seu-servidor/translate"><button class="primary" style="margin-top:12px" onclick="saveEndpoint()">Salvar configuração</button><p class="small muted">Deixe o campo vazio e salve para usar apenas o tradutor do navegador neste dispositivo. Outros participantes podem usar serviços externos.</p><button class="secondary" onclick="usePublicTranslator()">Usar Scoop LibreTranslate</button><p id="providerStatus" class="small muted" role="status"></p></div><div class="panel"><h3>Comunicação e armazenamento</h3><ul><li>WebRTC P2P para áudio/vídeo até quatro participantes; sinalização por WebSocket em memória e chat direto com retransmissão temporária quando necessário.</li><li>Contatos, perfil, histórico e agenda são locais, sem sincronização entre dispositivos.</li><li>Salas usam links com identificador aleatório. Quem possui o link pode entrar se tiver acesso ao site.</li><li>O STUN público é auxiliar; redes restritas podem exigir um TURN próprio.</li></ul></div><div class="panel"><h3>Próxima etapa para produção</h3><p class="muted">Controle de acesso, TURN e SFU próprios, controles de retenção, proteção contra abuso e testes de carga. Para IA com licença comercial, avalie Whisper, LibreTranslate/Argos e Piper com modelos e vozes compatíveis. Hospedar esses serviços requer CPU/GPU e tráfego; software gratuito não garante operação sem custo.</p></div></section>
</main></div><div class="toast" id="toast"></div><div class="modal" id="modal"><div class="modalcontent" id="modalContent"></div></div>
<script>
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), uid=()=>crypto.randomUUID(), read=(k,v)=>{try{return JSON.parse(localStorage.getItem('linguo_'+k))??v}catch{return v}}, save=(k,v)=>localStorage.setItem('linguo_'+k,JSON.stringify(v));
const langs=[['pt-BR','Português'],['en-US','Inglês'],['es-ES','Espanhol'],['fr-FR','Francês'],['de-DE','Alemão'],['it-IT','Italiano'],['ja-JP','Japonês'],['ko-KR','Coreano'],['zh-CN','Chinês'],['ar-SA','Árabe'],['ru-RU','Russo'],['hi-IN','Hindi'],['tr-TR','Turco'],['nl-NL','Holandês'],['pl-PL','Polonês'],['uk-UA','Ucraniano'],['vi-VN','Vietnamita'],['id-ID','Indonésio'],['th-TH','Tailandês'],['sv-SE','Sueco']];
let person=read('name','Você'), friends=read('friends',[]), agenda=read('agenda',[]), history=read('history',[]), session=null, recognition=null, audioTimer=null, stream=null, peers=new Map(), messages=[], translationQueue=Promise.resolve(), translatorCache=new Map(), activeView='home', toastTimer;
const navs=[['home','⌂','Início'],['rooms','▣','Salas'],['chat','▤','Mensagens'],['friends','♙','Contatos'],['agenda','▦','Agenda'],['settings','⚙','Configurações']];
$('nav').innerHTML=navs.map(([id,ic,name])=>'<button data-nav="'+id+'" onclick="show(\''+id+'\')"><span style="font-size:20px">'+ic+'</span>'+name+'</button>').join('');
function show(id){activeView=id;document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id===id));document.querySelectorAll('[data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===id));$('crumb').textContent='Workspace / '+(navs.find(x=>x[0]===id)?.[2]||'Chamada');render();scrollTo(0,0)}
function toast(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.display='none',3600)}
function modal(title,body,submit,label='Salvar'){ $('modalContent').innerHTML='<h2>'+esc(title)+'</h2><form id="modalForm">'+body+'<div class="actions"><button type="submit" class="primary">'+esc(label)+'</button><button type="button" class="secondary" onclick="closeModal()">Cancelar</button></div></form>';$('modal').classList.add('open');$('modalForm').onsubmit=e=>{e.preventDefault();submit(new FormData(e.target));};}
function closeModal(){$('modal').classList.remove('open')}
function profile(){modal('Seu nome','<label>Nome de exibição</label><input name="name" value="'+esc(person)+'" required maxlength="50">',f=>{person=f.get('name').trim()||'Você';save('name',person);if(session)session.name=person;closeModal();render();toast('Perfil atualizado')})}
function addContact(e){
 e.preventDefault();
 const field=$('contactName'),name=field.value.trim();
 if(!name){toast('Digite o nome do contato');field.focus();return}
 if(friends.some(f=>f.name.trim().localeCompare(name,'pt-BR',{sensitivity:'accent'})===0)){
  toast('Esse nome já está salvo. Use um sobrenome para diferenciar.');field.focus();return;
 }
 friends.unshift({id:uid(),name});save('friends',friends);field.value='';render();toast('Contato adicionado');
}
function scheduleDialog(){modal('Agendar reunião','<label>Título</label><input name="title" required maxlength="100"><label>Data e horário</label><input name="date" type="datetime-local" required><label>Descrição (opcional)</label><textarea name="description" rows="3"></textarea>',f=>{agenda.push({id:uid(),room:uid(),title:f.get('title'),date:f.get('date'),description:f.get('description')});save('agenda',agenda);closeModal();render();toast('Reunião agendada neste dispositivo')})}
function listAgenda(all){const rows=agenda.slice().sort((a,b)=>a.date.localeCompare(b.date));return (all?rows:rows.filter(a=>new Date(a.date)>=new Date()).slice(0,3)).map(a=>'<div class="listrow"><div class="tileicon violet">▦</div><div class="grow"><strong>'+esc(a.title)+'</strong><div class="small muted">'+new Date(a.date).toLocaleString('pt-BR')+'</div><div class="small muted">'+esc(a.description)+'</div></div><button class="mini" onclick="enter(\''+a.room+'\',true)">Entrar</button><button class="mini" onclick="copyRoom(\''+a.room+'\')">Link</button>'+(all?'<button class="mini" onclick="removeAgenda(\''+a.id+'\')">Excluir</button>':'')+'</div>').join('')||'<div class="empty">Nenhuma reunião agendada.</div>'}
function listFriends(all){return (all?friends:friends.slice(0,3)).map(f=>'<div class="listrow"><div class="avatar">'+esc(f.name.slice(0,1).toUpperCase())+'</div><div class="grow"><strong>'+esc(f.name)+'</strong></div><button class="mini" onclick="callFriend(\''+f.id+'\')">Convidar</button>'+(all?'<button class="mini" onclick="removeFriend(\''+f.id+'\')">Excluir</button>':'')+'</div>').join('')||'<div class="empty">'+(all?'Nenhum contato salvo.':'<button class="textbtn" onclick="show(&quot;friends&quot;)">Adicionar contato</button>')+'</div>'}
function render(){$('profileName').textContent=person;$('profileAvatar').textContent=person[0]?.toUpperCase()||'V';$('homeAgenda').innerHTML=listAgenda(false);$('agendaList').innerHTML=listAgenda(true);$('homeFriends').innerHTML=listFriends(false);$('friendsList').innerHTML=listFriends(true);$('roomHistory').innerHTML=history.map(r=>'<div class="listrow"><div class="tileicon mint">▣</div><div class="grow"><strong>'+esc(r.name)+'</strong><div class="small muted">'+new Date(r.created).toLocaleString('pt-BR')+'</div></div><button class="mini" onclick="enter(\''+r.id+'\',true)">Entrar</button><button class="mini" onclick="copyRoom(\''+r.id+'\')">Link</button></div>').join('')||'<div class="empty">Nenhuma sala recente.</div>';if(session)$('chatIntro').textContent='Você está em uma sala. Abra a conversa para enviar mensagens.'}
function removeFriend(id){if(!confirm('Excluir este contato da lista?'))return;friends=friends.filter(f=>f.id!==id);save('friends',friends);render()}function removeAgenda(id){agenda=agenda.filter(a=>a.id!==id);save('agenda',agenda);render()}
function callFriend(id){
 const f=friends.find(x=>x.id===id);if(!f)return;
 const current=session,room=current?.room||uid(),url=invite(room);
 modal('Convidar '+f.name,
  '<p class="muted">'+(current?'Compartilhe o link da chamada atual.':'Envie o link e entre na sala para conversar.')+'</p>'+
  '<input aria-label="Link da sala" readonly onclick="this.select()" value="'+esc(url)+'">'+
  '<div class="actions"><button class="secondary" type="button" id="contactCopy">Copiar link</button>'+
  '<button class="secondary" type="button" id="contactMail">Enviar por e-mail</button></div>',
  ()=>{closeModal();if(current&&session===current)show('meeting');else enter(room,false)},
  current?'Voltar à chamada':'Entrar na sala');
 $('contactCopy').onclick=async()=>{
  try{await navigator.clipboard.writeText(url);toast('Link copiado. Envie para '+f.name)}
  catch{$('modalForm').querySelector('input').select();toast('Copie o link selecionado')}
 };
 $('contactMail').onclick=()=>{
  location.href='mailto:'+encodeURIComponent(f.email||'')+'?subject=Convite%20Linguo&body='+encodeURIComponent('Olá, '+f.name+'! Entre na nossa sala pelo link '+url);
 };
}
function invite(r){return location.origin+location.pathname+'?room='+encodeURIComponent(r)}
async function copyRoom(r){try{await navigator.clipboard.writeText(invite(r));toast('Link copiado')}catch{modal('Link da sala','<input readonly value="'+esc(invite(r))+'">',()=>closeModal(),'Fechar')}}
function copyInvite(){if(session)copyRoom(session.room)}
function newRoom(video){enter(uid(),video)}
function joinDialog(){modal('Entrar em uma sala','<label>Link ou código da sala</label><input name="link" placeholder="Cole aqui o convite" required>',f=>{let r=String(f.get('link')).trim();try{r=new URL(r).searchParams.get('room')||r}catch{}if(!validRoom(r)){toast('Código de sala inválido');return}closeModal();enter(r,true)},'Entrar')}
function validRoom(r){return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(r)}
for(const id of ['spoken','listen'])$(id).innerHTML=langs.map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join('');
$('spoken').value=read('spoken','pt-BR');$('listen').value=read('listen','en-US');$('spoken').onchange=()=>{save('spoken',$('spoken').value);if($('translate').checked)startRecognition()};$('listen').onchange=()=>{save('listen',$('listen').value);translatorCache.clear();if($('translate').checked)translationChanged()};const defaultEndpoint='https://drjahanzeb-libretranslate.hf.space/translate';
let endpoint=read('endpoint',defaultEndpoint);
function showProvider(){
 $('endpoint').value=endpoint;
 const provider=endpoint===defaultEndpoint?'Scoop LibreTranslate':endpoint?'LibreTranslate · '+new URL(endpoint).hostname:'Tradutor do navegador';
 $('providerStatus').textContent='Selecionado · '+provider;
 $('providerNote').textContent=(endpoint?provider+' recebe as transcrições para tradução. ':'Tradução neste navegador. ')+'Ao ativar, você compartilha suas frases com a sala. Outros participantes podem enviá-las a tradutores externos.';
}
function saveEndpoint(){
 const value=$('endpoint').value.trim();
 if(value)try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password)throw Error();
 }catch{toast('Use uma URL HTTPS válida sem credenciais');return}
 endpoint=value;save('endpoint',endpoint);translatorCache.clear();showProvider();toast('Configuração salva');
}
function usePublicTranslator(){$('endpoint').value=defaultEndpoint;saveEndpoint()}
try{showProvider()}catch{endpoint='';showProvider()}
function connectRoom(s){
 const ws=s.socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/api/room');
 ws.onopen=()=>ws.send(JSON.stringify({op:'join',room:s.room,id:s.id,name:s.name}));
 let pending=Promise.resolve();
 ws.onmessage=({data})=>{
  pending=pending.then(async()=>{
   if(session!==s)return;
   const msg=JSON.parse(data);
   if(!msg.members)return event(msg);
   s.connecting=false;
   $('meetingStatus').textContent='Sala conectada · '+msg.members.length+' participante(s)';
   await syncPeers(msg.members);
  }).catch(err=>{if(session===s)$('mediaNote').textContent='Falha de mídia: '+err.message});
 };
 ws.onclose=e=>{
  if(session!==s)return;
  leave(false);
  $('meetingStatus').textContent=e.reason||'Conexão encerrada. Entre novamente.';
  toast($('meetingStatus').textContent);
 };
}
function setupChat(channel,p,id){
 p.chat=channel;
 channel.onmessage=({data})=>{
  if(peers.get(id)===p&&typeof data==='string'&&data.length<=2000)addMessage(p.name,data);
 };
}
async function signal(kind,payload,target='*'){
 const ws=session?.socket;
 if(ws?.readyState!==WebSocket.OPEN)throw Error('Sala desconectada');
 const participants=Array.from(peers.values());
 if(kind==='chat'&&participants.length&&participants.every(p=>p.chat?.readyState==='open')){
  for(const p of participants)p.chat.send(payload.text);
  return;
 }
 ws.send(JSON.stringify({kind,payload,target}));
}
function safeSignal(kind,payload,target){signal(kind,payload,target).catch(e=>{$('meetingStatus').textContent='Erro de sinalização: '+e.message})}
async function enter(room,video){if(!validRoom(room))return;if(session)await leave(false);const s={room,id:uid(),name:person,video,mic:true,connecting:true};session=s;preview?.();messages=[];peers.clear();$('messages').innerHTML='';$('videos').innerHTML='';$('translate').checked=false;$('translatedOnly').checked=false;$('caption').textContent='As legendas e traduções aparecerão aqui.';$('mediaNote').textContent='Solicitando acesso ao microfone'+(video?' e câmera':'')+'…';$('meetingStatus').textContent='Conectando…';$('meetingTitle').textContent=agenda.find(a=>a.room===room)?.title||'Sala de conversa';history=[{id:room,name:$('meetingTitle').textContent,created:Date.now()},...history.filter(x=>x.id!==room)].slice(0,20);save('history',history);const u=new URL(location.href);u.searchParams.set('room',room);window.history.replaceState({},'',u);show('meeting');addVideo(s.id,person,true);let acquired=null;try{acquired=await navigator.mediaDevices.getUserMedia({audio:true,video});}catch(e){$('mediaNote').textContent='Mídia não disponível: '+e.message+'. Você ainda pode usar o chat e tentar novamente.'}if(session!==s){acquired?.getTracks().forEach(t=>t.stop());return}stream=acquired;if(stream){attach(s.id,stream);$('mediaNote').textContent='Mídia local pronta. Compartilhe o convite para receber participantes.'}updateMediaBtns();if($('translate').checked)startRecognition();connectRoom(s);audioTimer=setInterval(updateRemoteAudio,1000)}
function addVideo(id,name,local=false){if($('v-'+id))return;let box=document.createElement('div');box.className='videoBox';box.id='v-'+id;box.innerHTML='<div class="avatar">'+esc(name[0]?.toUpperCase()||'?')+'</div><video autoplay playsinline '+(local?'muted':'')+'></video><span class="name">'+esc(name)+(local?' (você)':'')+'</span>';$('videos').append(box)}
function attach(id,ms){const v=$('v-'+id)?.querySelector('video');if(!v)return;v.srcObject=ms;v.style.opacity=ms.getVideoTracks().length?'1':'0';v.play().catch(()=>{});if(id!==session?.id)updateRemoteAudio()}
function updateRemoteAudio(){for(const [id,p] of peers){const v=$('v-'+id)?.querySelector('video');if(v)v.muted=!!($('translate').checked&&$('translatedOnly').checked&&p.translatedAt&&Date.now()-p.translatedAt<20000)}}
function updateMediaBtns(){let a=stream?.getAudioTracks().some(t=>t.enabled),v=stream?.getVideoTracks().some(t=>t.enabled);$('micBtn').textContent=a?'Mic ligado':'Mic desligado';$('camBtn').textContent=v?'Câmera ligada':'Câmera desligada';let el=$('v-'+session?.id)?.querySelector('video');if(el)el.style.opacity=v?'1':'0'}
async function toggleMedia(kind){if(!session)return;let tracks=stream?.getTracks().filter(t=>t.kind===kind)||[];if(tracks.length){tracks.forEach(t=>t.enabled=!t.enabled)}else{try{const m=await navigator.mediaDevices.getUserMedia({audio:kind==='audio',video:kind==='video'});if(!session){m.getTracks().forEach(t=>t.stop());return}stream??=new MediaStream();for(const t of m.getTracks()){stream.addTrack(t);for(const p of peers.values()){const trans=p.pc.getTransceivers().find(x=>x.receiver.track.kind===kind);if(trans)await trans.sender.replaceTrack(t)}}attach(session.id,stream)}catch(e){toast('Não foi possível ativar a mídia: '+e.message)}}updateMediaBtns();if(kind==='audio'&&$('translate').checked){if(stream?.getAudioTracks().some(t=>t.enabled))startRecognition();else{stopRecognition();$('engineStatus').textContent='Microfone desligado.'}}}
async function shareScreen(){if(!session)return;try{const screen=await navigator.mediaDevices.getDisplayMedia({video:true});const t=screen.getVideoTracks()[0], original=stream?.getVideoTracks()[0];for(const p of peers.values()){const tr=p.pc.getTransceivers().find(x=>x.receiver.track.kind==='video');await tr?.sender.replaceTrack(t)}attach(session.id,screen);t.onended=async()=>{for(const p of peers.values()){const tr=p.pc.getTransceivers().find(x=>x.receiver.track.kind==='video');await tr?.sender.replaceTrack(original||null)}if(session&&stream)attach(session.id,stream);updateMediaBtns()};toast('Compartilhamento ativo')}catch(e){toast('Compartilhamento indisponível: '+e.message)}}
async function ensurePeer(id,name,initiator){if(peers.has(id))return peers.get(id);if(!session)return;addVideo(id,name);const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});const p={pc,name,ice:[],remote:new MediaStream()};peers.set(id,p);if(initiator)setupChat(pc.createDataChannel('chat'),p,id);else pc.ondatachannel=e=>setupChat(e.channel,p,id);for(const kind of ['audio','video']){const track=stream?.getTracks().find(t=>t.kind===kind);pc.addTransceiver(track||kind,{direction:'sendrecv',streams:stream?[stream]:[]})}pc.ontrack=e=>{if(!p.remote.getTracks().some(t=>t.id===e.track.id))p.remote.addTrack(e.track);attach(id,p.remote)};pc.onicecandidate=e=>{if(e.candidate)safeSignal('ice',e.candidate.toJSON(),id)};pc.onconnectionstatechange=()=>{$('mediaNote').textContent=p.name+': '+({connected:'mídia conectada',failed:'falha na mídia — pode precisar de TURN',disconnected:'mídia desconectada',connecting:'conectando mídia'}[pc.connectionState]||pc.connectionState)};if(initiator){await pc.setLocalDescription(await pc.createOffer());await signal('offer',pc.localDescription.toJSON(),id)}return p}
async function syncPeers(members){if(!session)return;const ids=new Set(members.map(m=>m.id));for(const [id,p] of peers)if(!ids.has(id)){p.pc.close();peers.delete(id);$('v-'+id)?.remove()}for(const m of members)if(m.id!==session.id&&!peers.has(m.id))await ensurePeer(m.id,m.name,session.id<m.id)}
async function event(e){if(!session||e.sender===session.id)return;const data=e.payload;let p=peers.get(e.sender);if(['offer','answer','ice'].includes(e.kind)){p??=await ensurePeer(e.sender,e.name||'Participante',false);if(!p)return;if(e.kind==='offer'){await p.pc.setRemoteDescription(data);for(const c of p.ice.splice(0))await p.pc.addIceCandidate(c);await p.pc.setLocalDescription(await p.pc.createAnswer());await signal('answer',p.pc.localDescription.toJSON(),e.sender)}else if(e.kind==='answer'){await p.pc.setRemoteDescription(data);for(const c of p.ice.splice(0))await p.pc.addIceCandidate(c)}else if(p.pc.remoteDescription)await p.pc.addIceCandidate(data);else p.ice.push(data)}else if(e.kind==='chat'){addMessage(e.name,data.text)}else if(e.kind==='speech'&&$('translate').checked){const s=session;translationQueue=translationQueue.then(()=>session===s&&$('translate').checked?translateSpeech(e.name,data,e.sender):null).catch(()=>{})}}
function addMessage(name,t){let el=document.createElement('div');el.className='message';el.innerHTML='<small>'+esc(name)+'</small>'+esc(t);$('messages').append(el);$('messages').scrollTop=$('messages').scrollHeight}
async function sendChat(e){e.preventDefault();if(!session||session.connecting){toast('A sala ainda não está conectada');return}const t=$('message').value.trim();if(!t)return;try{await signal('chat',{text:t});addMessage(person,t);$('message').value=''}catch(e){toast('Mensagem não enviada: '+e.message)}}
let preview=null;
function engineName(){return $('roomEngine').value==='vosk'?'Vosk':'Whisper Tiny'}
function chooseEngine(engine,persist=true){
 preview?.();
 const value=engine==='vosk'?'vosk':'whisper';
 $('roomEngine').value=$('settingsEngine').value=value;
 if(persist)save('engine',value);
 $('enginePreview').textContent='Amostra em português sem usar o microfone.';
 $('engineStatus').textContent=engineName()+' selecionado.';
 if(session&&$('translate').checked)startRecognition();
}
chooseEngine(read('engine','whisper'),false);
async function previewEngine(){
 const out=$('enginePreview'),btn=$('tryEngine'),name=engineName();
 let job,ctx,timeout;
 function finish(message){
  if(preview!==finish)return;
  preview=null;clearTimeout(timeout);job?.stop();ctx?.close();btn.disabled=false;
  out.textContent=message||'';
 }
 preview=finish;btn.disabled=true;
 timeout=setTimeout(()=>finish('O teste demorou demais. Tente novamente.'),90000);
 out.textContent='Preparando '+name+'…';
 try{
  ctx=new AudioContext({sampleRate:16000});
  await ctx.resume();
  const {listen}=await import('/voice/recognition.js');
  if(preview!==finish)return;
  const target=ctx.createMediaStreamDestination();
  job=listen(target.stream,$('settingsEngine').value,'pt-BR',text=>finish(name+' reconheceu “'+text+'”'),e=>finish(e.message));
  const audio=ctx.createBufferSource();
  audio.buffer=await ctx.decodeAudioData(await (await fetch('/voice/sample.wav')).arrayBuffer());
  await job.ready;
  if(preview!==finish)return;
  out.textContent='Transcrevendo “Bom dia, como você está hoje?”…';
  audio.connect(target);audio.start();
 }catch(e){finish(e.message)}
}
function stopRecognition(){
 recognition?.stop();recognition=null;
 $('engineStatus').textContent=engineName()+' selecionado.';
}
async function startRecognition(){
 stopRecognition();preview?.();
 const status=$('engineStatus'),lang=$('spoken').value,name=engineName();
 if(!session||!$('translate').checked)return;
 if(!stream?.getAudioTracks().some(t=>t.enabled&&t.readyState==='live')){
  status.textContent='Ligue o microfone para transcrever.';return;
 }
 const token={stop(){token.job?.stop()}};
 recognition=token;
 const fail=e=>{if(recognition===token){stopRecognition();status.textContent=name+' · '+e.message}};
 status.textContent='Carregando '+name+'… Aguarde para falar.';
 try{
  const {listen}=await import('/voice/recognition.js');
  if(recognition!==token)return;
  token.job=listen(stream,$('roomEngine').value,lang,text=>{
   if(recognition!==token)return;
   $('caption').textContent='Você: '+text;
   safeSignal('speech',{text,lang});
  },fail);
  await token.job.ready;
  if(recognition===token)status.textContent=name+' ativo · Pode falar.';
 }catch(e){fail(e)}
}
async function translationChanged(){if(!$('translate').checked){stopRecognition();speechSynthesis.cancel();updateRemoteAudio();$('translationStatus').textContent='Áudio original ativo.';return}if(!('speechSynthesis'in window)){ $('translate').checked=false;toast('Síntese de voz indisponível');return}if(!window.Translator&&!endpoint){$('translationStatus').textContent='Tradução entre idiomas indisponível: configure LibreTranslate ou use um navegador com Translator API. O áudio original permanece ativo.'}else $('translationStatus').textContent='Tradução por frases ativa. Os demais participantes também devem ativar o reconhecimento. O áudio original permanece ativo até receber tradução válida. Use fones para evitar realimentação.';startRecognition()}
async function translateText(data,report=()=>{}){
 const source=data.lang.split('-')[0],target=$('listen').value.split('-')[0];
 if(source===target)return data.text;
 if(endpoint){
  try{
   const response=await fetch(endpoint,{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',
    body:new URLSearchParams({q:data.text,source,target,format:'text'}),
    signal:AbortSignal.timeout(6000)
   });
   if(!response.ok)throw Error('HTTP '+response.status);
   const {translatedText}=await response.json();
   if(typeof translatedText!=='string'||!translatedText.trim())throw Error('Resposta inválida');
   report('LibreTranslate');
   return translatedText;
  }catch(e){
   if(!window.Translator)throw Error('LibreTranslate indisponível · '+e.message);
  }
 }
 if(!window.Translator)throw Error('Tradutor do navegador indisponível');
 const key=source+'>'+target;
 let tr=translatorCache.get(key);
 if(!tr){
  tr=await Translator.create({sourceLanguage:source,targetLanguage:target});
  translatorCache.set(key,tr);
 }
 const text=await tr.translate(data.text);
 if(!text?.trim())throw Error('Tradução vazia');
 report(endpoint?'Navegador (LibreTranslate indisponível)':'Navegador');
 return text;
}
async function testVoice(){
 const out=$('diagnostic'), lang=$('spoken').value.split('-')[0];
 const sample={pt:'Bom dia',en:'Good morning',fr:'Bonjour',es:'Buenos días',de:'Guten Morgen',it:'Buongiorno',ja:'おはようございます',ko:'좋은 아침입니다',zh:'早上好',ru:'Доброе утро',ar:'صباح الخير',hi:'सुप्रभात',tr:'Günaydın',nl:'Goedemorgen',pl:'Dzień dobry',uk:'Добрий ранок',vi:'Chào buổi sáng',id:'Selamat pagi',th:'สวัสดีตอนเช้า',sv:'God morgon'}[lang];
 const info=engineName()+' selecionado. ';
 out.textContent=info+'Preparando tradução…';
 try{
  if(!sample||lang===$('listen').value.split('-')[0])throw Error('Escolha dois idiomas diferentes na sala.');
  let provider='';const text=await translateText({text:sample,lang:$('spoken').value},v=>provider=v);
  const result=provider+' · '+sample+' → '+text+'. ';
  out.textContent=result+'Preparando voz…';
  if(!window.speechSynthesis){out.textContent=result+'Voz indisponível.';return}
  const u=new SpeechSynthesisUtterance(text);
  u.lang=$('listen').value;
  u.onend=()=>out.textContent=result+'Leitura concluída.';
  u.onerror=()=>out.textContent=result+'Falha na leitura.';
  speechSynthesis.speak(u);
 }catch(e){out.textContent=info+'Teste interrompido. '+e.message}
}
async function translateSpeech(name,data,sender){
 const current=session;
 try{let provider='Mesmo idioma';const t=await translateText(data,v=>provider=v);
 if(session!==current||!session||!$('translate').checked)return;const peer=peers.get(sender);if(peer)peer.translatedAt=Date.now();updateRemoteAudio();$('caption').textContent=name+': '+t;const u=new SpeechSynthesisUtterance(t);u.lang=$('listen').value;speechSynthesis.speak(u);$('translationStatus').textContent=provider+' · Tradução por frases ativa. Use fones; o modo somente traduzido silencia o original após a primeira tradução válida.'}catch(e){if(session!==current)return;$('caption').textContent=name+' (original): '+data.text;$('translationStatus').textContent='Não traduzido: '+e.message}}
async function leave(goHome=true){const s=session;session=null;clearInterval(audioTimer);stopRecognition();window.speechSynthesis?.cancel();for(const p of peers.values())p.pc.close();peers.clear();stream?.getTracks().forEach(t=>t.stop());stream=null;s?.socket?.close();$('messages').replaceChildren();$('caption').textContent='';$('videos').replaceChildren();if(goHome){const u=new URL(location.href);u.searchParams.delete('room');window.history.replaceState({},'',u);show('home');toast('Você saiu da sala')}}
window.addEventListener('pagehide',()=>leave(false));
show('home');const roomParam=new URL(location.href).searchParams.get('room');if(validRoom(roomParam||'')){modal('Convite recebido','<p class="muted">Você foi convidado para uma sala Linguo. Escolha como deseja entrar.</p><label>Seu nome</label><input name="name" required maxlength="50" value="'+esc(person)+'"><label class="inline"><input name="video" type="checkbox" checked> Ligar câmera</label>',f=>{person=f.get('name');save('name',person);closeModal();enter(roomParam,!!f.get('video'))},'Entrar na sala')}
</script></body></html>`;
export default html;
