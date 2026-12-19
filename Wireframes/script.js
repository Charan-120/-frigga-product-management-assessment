const tabs=[...document.querySelectorAll('[data-panel]')];
const panels=[...document.querySelectorAll('.panel')];
function show(id){panels.forEach(p=>p.classList.toggle('active',p.id===id));tabs.forEach(t=>t.classList.toggle('active',t.dataset.panel===id));}
tabs.forEach(t=>t.addEventListener('click',e=>{e.preventDefault();show(t.dataset.panel)}));
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>show(t.dataset.panel)));
document.querySelector('#ask').addEventListener('click',()=>{const q=document.querySelector('#question').value.trim();if(!q){show('empty');return;}show('loading');window.setTimeout(()=>show('answer'),500)});
document.querySelector('#retry').addEventListener('click',()=>show('loading'));
document.querySelector('#open-search').addEventListener('click',()=>{show('empty');document.querySelector('#question').focus()});
