import {cp,mkdir,writeFile} from 'node:fs/promises';
import html from '../worker/index.js';
await mkdir('public-build',{recursive:true});
await cp('voice','public-build/voice',{recursive:true});
await writeFile('public-build/index.html',html);
