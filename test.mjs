import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import vm from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const dataContext={window:{}};
vm.runInNewContext(read('./data.js'),dataContext);
vm.runInNewContext(read('./scenes.js'),dataContext);
const bank=dataContext.window.RIJBEWIJS_DATA;
const html=read('./index.html');
const js=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const node=()=>({innerHTML:'',textContent:'',disabled:false,focus(){},setAttribute(){},classList:{toggle(){}}});
const main=node(),next=node(),feedback=node();
const doc={querySelector:s=>({'#app':main,'#next':next,'#feedback':feedback}[s]||node()),querySelectorAll:()=>[],addEventListener(){}};
const storage={getItem:()=>null,setItem(){}};
const context={window:{...dataContext.window,scrollTo(){}},document:doc,localStorage:storage,confirm:()=>true,assert,console,setInterval,clearInterval};
vm.runInNewContext(js+
"\nassert.equal(questions.length,222);"+
"\nassert.equal(new Set(questions.map(q=>q.id)).size,questions.length);"+
"\nassert.equal(chapters.length,22);"+
"\nassert.equal(pool.length,214);"+
"\nassert.equal(illustrated.length,93); assert.equal(priority.length,42);"+
"\nassert.ok(questions.every(q=>q.options.length===3&&new Set(q.options).size===3&&q.options[q.correct]&&sources[q.source]&&chapters.find(c=>c.id===q.chapter)));"+
"\nassert.ok(chapters.every(c=>Array.isArray(c.lessons)&&c.lessons.every(l=>sources[l.source]&&l.article&&l.text)));"+
"\nassert.ok(illustrated.every(q=>renderVisual(q).includes('<svg')&&!renderVisual(q).includes('undefined')&&renderVisual(q).includes('</svg>')));"+
"\nassert.ok(app.innerHTML.includes('Verkeerssituaties'));"+
"\nrenderPage('situations'); assert.ok(app.innerHTML.includes('42 voorrangssituaties'));"+
"\nlesson('h12'); assert.ok(app.innerHTML.includes('Uitgewerkte voorbeelden')&&app.innerHTML.includes('traffic-scene'));"+
"\nstart('practice',[illustrated[0],illustrated[1]]); assert.ok(app.innerHTML.includes('traffic-scene')); let first=session.items[0].q; choose(first.correct); assert.ok(session.locked&&session.answers[0].correct); assert.ok(document.querySelector('#feedback').innerHTML.includes('Goed geantwoord')); advance();"+
"\nlet second=session.items[1].q; choose((second.correct+1)%3); assert.ok(!session.answers[1].correct); advance(); assert.ok(session.finished&&app.innerHTML.includes('1/2')&&app.innerHTML.includes('traffic-scene')); assert.equal(progress.answers[second.id].last,false);"+
"\nfor(let j=0;j<20;j++){const exam=makeExam();assert.equal(exam.length,50);assert.equal(new Set(exam.map(q=>q.id)).size,50);assert.equal(exam.filter(q=>q.scene).length,25);}"+
"\nstart('exam',makeExam()); for(let i=0;i<50;i++){let q=session.items[session.index].q;commit(i<41?q.correct:null);} assert.ok(session.finished&&progress.exams.at(-1).score===41&&app.innerHTML.includes('Geslaagd!'));"+
"\nstart('exam',makeExam()); for(let i=0;i<50;i++){let q=session.items[session.index].q;commit(i<40?q.correct:null);} assert.ok(session.finished&&progress.exams.at(-1).score===40&&app.innerHTML.includes('Nog niet geslaagd'));"+
"\nrenderPage('progress'); assert.ok(app.innerHTML.includes('41/50'));",
context);
console.log('OK: 222 vragen, 22 hoofdstukken, 93 SVG-situaties, 42 voorrangscases; 20 unieke examensteekproeven, feedback, voortgang, scoregrenzen en review.');
