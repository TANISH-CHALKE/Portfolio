const root=document.documentElement;
const saved=localStorage.getItem('tc-theme');
root.dataset.theme=saved || 'dark';
const toggle=document.getElementById('themeToggle');
function updateThemeLabel(){const dark=root.dataset.theme==='dark';toggle.querySelector('.theme-label').textContent=dark?'LIGHT':'DARK';toggle.querySelector('.theme-icon').textContent=dark?'☼':'◐';}
updateThemeLabel();
toggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('tc-theme',root.dataset.theme);updateThemeLabel();});
const menu=document.getElementById('menuToggle'),nav=document.querySelector('.desktop-nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.section-heading,.about-grid,.skill-group,.learning-card,.pr-row,.project-card,.education-card,.achievement-row,.journal-card,.profile-links>a,.contact-grid').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
// Search + category filters work together.
let activeFilter='all';
const projectSearch=document.getElementById('projectSearch'), projectCards=[...document.querySelectorAll('.project-card')], projectCount=document.getElementById('projectCount');
function filterProjects(){const q=(projectSearch?.value||'').toLowerCase().trim();let n=0;projectCards.forEach(card=>{const categoryMatch=activeFilter==='all'||card.dataset.category===activeFilter;const textMatch=card.innerText.toLowerCase().includes(q);card.hidden=!(categoryMatch&&textMatch);if(!card.hidden)n++;});projectCount.textContent=`${n} project${n===1?'':'s'}`;}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;filterProjects();}));
projectSearch?.addEventListener('input',filterProjects);
// Search contributions by number, topic, or title.
const prSearch=document.getElementById('prSearch'),prRows=[...document.querySelectorAll('.pr-row')],prCount=document.getElementById('prCount');
prSearch?.addEventListener('input',()=>{const q=prSearch.value.toLowerCase().trim();let n=0;prRows.forEach(row=>{row.hidden=!row.innerText.toLowerCase().includes(q);if(!row.hidden)n++;});prCount.textContent=`${n} shown`;});
// Local clock, using the browser's local timezone.
const clock=document.getElementById('localClock');
function tick(){clock.textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}
tick();setInterval(tick,1000);
const heroClock=document.getElementById('heroClock');
function tickHero(){if(heroClock)heroClock.textContent=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}
tickHero();setInterval(tickHero,1000);
// Tiny terminal: commands navigate and explain, without pretending to run a backend.
const output=document.getElementById('terminalOutput'),form=document.getElementById('terminalForm'),input=document.getElementById('terminalInput');
const commands={help:'Try: about, stack, projects, contributions, contact, clear.',about:'First-year CS student. Interested in software, AI/ML, open source, problem solving and quantitative finance.',stack:'Python · C · C++ · Go · SQL · Git · GitHub · Linux · Docker. Still learning; always improving.',projects:'Eight repositories are listed below. Use the project search to find one, then open its GitHub repository.',contributions:'10 S&AI exercism-python pull requests are listed on this page. Search by PR number or topic.',contact:'Email: tanishchalke416@gmail.com — use the contact form to compose a message.'};
function runCommand(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;if(cmd==='clear'){output.innerHTML='';return;}const result=commands[cmd]||`Command not found: ${cmd}. Type "help" to see available commands.`;const line=document.createElement('p');line.className='terminal-line';line.textContent='$ '+cmd;const answer=document.createElement('p');answer.className='terminal-result';answer.textContent=result;output.append(line,answer);if(cmd==='projects')document.getElementById('projects').scrollIntoView({behavior:'smooth'});if(cmd==='contributions')document.getElementById('contributions').scrollIntoView({behavior:'smooth'});if(cmd==='contact')document.getElementById('contact').scrollIntoView({behavior:'smooth'});output.scrollTop=output.scrollHeight;}
form.addEventListener('submit',e=>{e.preventDefault();runCommand(input.value);input.value='';});
document.querySelectorAll('[data-command]').forEach(btn=>btn.addEventListener('click',()=>runCommand(btn.dataset.command)));
document.getElementById('terminalClear').addEventListener('click',()=>output.innerHTML='');
// Journal cards open a readable note view.
const notes=[
{category:'01 / REFLECTION',title:'What my first hackathon taught me',body:'QuantumEdge was my first hackathon project at NST Vanguards. It taught me that building something with a team is not just about writing code. Integration, coordination and communication matter. A component can work perfectly on its own and still need thoughtful integration with the rest of the project. I came away understanding the value of breaking work into pieces, keeping teammates aligned and learning while building.'},
{category:'02 / EXPLORATION',title:'Learning the foundations of intelligent systems',body:'I am exploring AI and machine learning while trying to build strong foundations. I want to understand the mathematics behind models, how data shapes results, and how to evaluate whether an approach is actually useful. This note is a living place for experiments, concepts I need to revisit and questions that come up along the way.'},
{category:'03 / PROBLEM SOLVING',title:'Thinking in models, not just answers',body:'I am interested in the overlap between mathematics, probability, statistics, algorithms and quantitative finance. What I find interesting is the process of turning a vague question into a model, stating assumptions, testing edge cases and understanding where a solution breaks. I want to get better at explaining not only what works, but why.'}
];
const dialog=document.getElementById('journalDialog');
document.querySelectorAll('[data-journal]').forEach(card=>{const open=()=>{const note=notes[Number(card.dataset.journal)];document.getElementById('dialogCategory').textContent=note.category;document.getElementById('dialogTitle').textContent=note.title;document.getElementById('dialogBody').textContent=note.body;dialog.showModal();};card.addEventListener('click',open);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
document.getElementById('closeJournal').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent('Portfolio enquiry from '+d.get('name'));const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('message'));window.location.href='mailto:tanishchalke416@gmail.com?subject='+subject+'&body='+body;});
