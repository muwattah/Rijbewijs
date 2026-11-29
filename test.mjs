import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import vm from 'node:vm';
const dataContext={window:{}};
vm.runInNewContext(readFileSync(new URL('./data.js',import.meta.url),'utf8'),dataContext);
const bank=dataContext.window.RIJBEWIJS_DATA;
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const js=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const node=()=>({innerHTML:'',textContent:'',disabled:false,focus(){},setAttribute(){},classList:{toggle(){}}});
const main=node(),next=node(),feedback=node();
const doc={querySelector:s=>({'#app':main,'#next':next,'#feedback':feedback}[s]||node()),querySelectorAll:()=>[],addEventListener(){}};
const storage={getItem:()=>null,setItem(){}};
const context={window:{RIJBEWIJS_DATA:bank,scrollTo(){}},document:doc,localStorage:storage,confirm:()=>true,assert,console,setInterval,clearInterval};
vm.runInNewContext(js+
"\nassert.equal(questions.length,110);"+
"\nassert.equal(new Set(questions.map(q=>q.id)).size,questions.length);"+
"\nassert.equal(chapters.length,11);"+
"\nassert.equal(pool.length,102);"+
"\nassert.ok(questions.every(q=>q.options.length===3&&new Set(q.options).size===3&&q.options[q.correct]&&sources[q.source]&&chapters.find(c=>c.id===q.chapter)));"+
"\nassert.ok(app.innerHTML.includes('De weg naar jouw motorrijbewijs'));"+
"\nrenderPage('theory'); assert.ok(app.innerHTML.includes('HOOFDSTUK 11'));"+
"\nlesson('h1'); assert.ok(app.innerHTML.includes('Kernregels'));"+
"\nstart('practice',[questions[0],questions[1]]); let first=session.items[0].q; choose(first.correct); assert.ok(session.locked&&session.answers[0].correct); assert.ok(document.querySelector('#feedback').innerHTML.includes('Goed geantwoord')); advance();"+
"\nlet second=session.items[1].q; choose((second.correct+1)%3); assert.ok(!session.answers[1].correct); advance(); assert.ok(session.finished&&app.innerHTML.includes('1/2')); assert.equal(progress.answers[second.id].last,false);"+
"\nstart('exam',pool.slice(0,50)); assert.equal(new Set(session.items.map(x=>x.q.id)).size,50); for(let i=0;i<50;i++){let q=session.items[session.index].q;commit(i<41?q.correct:null);} assert.ok(session.finished&&progress.exams.at(-1).score===41&&app.innerHTML.includes('Geslaagd!'));"+
"\nstart('exam',pool.slice(0,50)); for(let i=0;i<50;i++){let q=session.items[session.index].q;commit(i<40?q.correct:null);} assert.ok(session.finished&&progress.exams.at(-1).score===40&&app.innerHTML.includes('Nog niet geslaagd'));"+
"\nrenderPage('progress'); assert.ok(app.innerHTML.includes('41/50'));",
context);
console.log('OK: 110 vragen, 11 hoofdstukken, 102 examenitems; oefenfeedback, foutenregistratie, unieke examenitems, scoregrenzen en geschiedenis.');
