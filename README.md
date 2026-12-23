# Linguo Connect

Com Node.js 22.13 ou superior, execute npm ci, npm test e npm start.
Abra http://127.0.0.1:3000. Para testar o convite use outro perfil do navegador.
npm run build e npm run validate verificam o pacote Node em dist. Execute npm ci --omit=dev dentro do pacote antes de iniciar em outra máquina.

## Funcionamento

Um único processo Node mantém as salas de até quatro pessoas em memória.
WebSocket em /api/room sinaliza chamadas e transmite transcrições e mensagens quando
o canal de chat WebRTC ainda não está disponível. Áudio e vídeo usam WebRTC.
A sala desaparece com a última desconexão. O mesmo link pode criar outra sala vazia.
Reiniciar o servidor desconecta todos. Perfil, contatos, agenda, preferências e
links recentes permanecem no navegador. Arquivos SQLite antigos não são lidos.

Em Configurações, teste tradução e voz. Para conversas, cada participante deve
habilitar tradução, selecionar idiomas e permitir o microfone. Em Configurações ou na sala, escolha o reconhecimento de voz. Whisper Tiny
é o padrão multilíngue. O Vosk instalado aceita apenas português. A escolha
vale para este navegador. Ao mudar de modelo, aguarde o aviso para falar.
A troca interrompe a transcrição em curso. O áudio é processado localmente
para o reconhecimento. A tradução usa o Scoop LibreTranslate público por padrão.
O navegador envia texto e idiomas a https://drjahanzeb-libretranslate.hf.space/translate.
Se falhar, tenta o Translator do navegador. Para usar apenas Translator neste
dispositivo, limpe a URL em Configurações e salve. Evite conversas sensíveis.Os modelos de fala e bibliotecas ficam em voice/ e são copiados para dist/voice/. Use fones.

O servidor escuta em 127.0.0.1 por padrão. Para acesso externo use proxy HTTPS
com suporte a WebSocket, controle de acesso e proteção contra abuso. Quem tiver
o convite pode entrar. Redes restritas podem exigir TURN, não incluído.
A versão Node requer um servidor contínuo e não funciona como Worker isolado.

## Vercel

A compilação gera public-build com a página e os modelos. A função api/room.js
atende WebSocket com Fluid compute. O limite configurado é 300 segundos.
Ao encerrar a conexão é preciso entrar novamente. As salas são locais a cada
instância. Participantes encaminhados a instâncias diferentes não se encontram.
Para chamadas longas ou múltiplas instâncias use um servidor de sinalização
persistente compartilhado. Valide uma chamada entre dois dispositivos antes
de disponibilizar para uso geral.

O diretório voice inclui Whisper Tiny multilíngue quantizado de
onnx-community/whisper-tiny, Transformers.js, ONNX Runtime Web, Vosk Browser
e o modelo vosk-model-small-pt-0.3 com parâmetros ajustados.
