'use strict';
const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
const dockerfile=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
const ignore=fs.readFileSync(path.join(root,'.dockerignore'),'utf8');
const compose=fs.readFileSync(path.join(root,'compose.yaml'),'utf8');
const tests=[
['HTML5 and Russian language',/<!doctype html>/i.test(html)&&/<html lang="ru">/.test(html)],
['CSS and JS linked',/href="styles\.css"/.test(html)&&/src="app\.js"/.test(html)],
['Navigation targets exist',['concepts','workflow','checks','commands'].every(id=>html.includes(`id="${id}"`))],
['Dockerfile uses nginx alpine and copies site',/FROM nginx:alpine/.test(dockerfile)&&/COPY \. \/usr\/share\/nginx\/html\//.test(dockerfile)],
['Dockerfile exposes port 80',/EXPOSE 80/.test(dockerfile)],
['dockerignore has required exclusions',['.git','node_modules','.env'].every(x=>ignore.split(/\r?\n/).includes(x))],
['Compose publishes 8080:80',/"8080:80"/.test(compose)],
['JavaScript implements menu, checklist and copy',js.includes("addEventListener('click'")&&js.includes("addEventListener('change'")&&js.includes('writeText(command)')],
['Responsive CSS breakpoint exists',/@media\s*\(max-width:\s*650px\)/.test(css)],
['Local asset files exist',['styles.css','app.js'].every(x=>fs.existsSync(path.join(root,x)))]
];
let failed=0;for(const [name,ok] of tests){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)failed++}
console.log(`${tests.length-failed}/${tests.length} checks passed`);if(failed)process.exit(1);