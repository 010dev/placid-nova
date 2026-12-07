import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {Cube,moveName,parseMoves} from './cube.mjs';
const {Search}=createRequire(import.meta.url)('./min2phase.cjs');
const input=process.env.MAKEFUN_INPUT_DIR??'/input', output=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let spent=0;
function run(face,depth,max,min){const s=new Search(),str=s.solution(face,depth,max,min,0);spent+=s.probe;const moves=typeof str==='string'&&!str.startsWith('Error')?parseMoves(str):null;if(!moves||!moves.length||moves.length>depth)return {moves:null,probe:s.probe};const cube=Cube.fromFacelets(face);if(!cube)return {moves:null,probe:s.probe};cube.apply(moves);return {moves:cube.isSolved()?moves:null,probe:s.probe};}
const rows=[];
for(const id of readdirSync(input).sort()) {const face=readFileSync(join(input,id,'cube.txt'),'utf8').trim();let r=run(face,19,100000,1000);const probes=r.probe;if(!r.moves)r=run(face,21,100000,1000);if(!r.moves)r=run(face,22,1000000,1000);if(!r.moves)throw Error(id);rows.push({id,face,moves:r.moves,probe:probes});}
const ranked=rows.filter(x=>x.moves.length>=19).sort((a,b)=>b.probe-a.probe||a.id.localeCompare(b.id));
const extra=Math.min(100000,Math.max(0,1000000-spent));
if(ranked.length&&extra){const target=ranked[0],r=run(target.face,18,extra,0);if(r.moves&&r.moves.length<target.moves.length)target.moves=r.moves;}
for(const {id,moves} of rows){mkdirSync(join(output,id),{recursive:true});writeFileSync(join(output,id,'solution.txt'),moves.map(moveName).join(' ')+'\n');}
