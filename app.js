const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<select id="type"><option>feat</option><option>fix</option><option>docs</option><option>refactor</option></select><input id="scope" placeholder="scope" /><input id="subject" placeholder="subject" style="min-width:280px" /><button id="build">Build</button>';
function run(){const t=document.getElementById('type').value;const s=document.getElementById('scope').value.trim();const sub=document.getElementById('subject').value.trim();const msg=`${t}${s?`(${s})`:''}: ${sub||'...'}`;out.textContent=`${msg}\nLength: ${msg.length}`;}
ui.addEventListener('input',run);ui.addEventListener('click',e=>{if(e.target.id==='build')run()});run();
