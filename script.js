// ---------- Loader ----------
window.addEventListener('load',()=>{
  setTimeout(()=>{document.getElementById('loader').classList.add('hide');},900);
});

// ---------- Theme toggle (in-memory, respects system preference) ----------
const themeBtn=document.getElementById('theme-toggle');
const root=document.documentElement;
let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
function applyTheme(){
  root.setAttribute('data-theme',theme);
  themeBtn.innerHTML = theme==='dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
applyTheme();
themeBtn.addEventListener('click',()=>{
  theme = theme==='dark' ? 'light' : 'dark';
  applyTheme();
});

// ---------- Mobile menu ----------
const burger=document.getElementById('nav-burger');
const mobileMenu=document.getElementById('mobile-menu');
burger.addEventListener('click',()=>mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileMenu.classList.remove('open')));

// ---------- Scroll progress + back to top + navspy ----------
const progress=document.getElementById('progress');
const backTop=document.getElementById('back-top');
const navLinks=document.querySelectorAll('.nav-links a');
const sections=document.querySelectorAll('section, header');
window.addEventListener('scroll',()=>{
  const h=document.documentElement;
  const scrolled=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
  progress.style.width=scrolled+'%';
  backTop.classList.toggle('show',h.scrollTop>500);

  let current='';
  sections.forEach(sec=>{
    const top=sec.offsetTop-140;
    if(h.scrollTop>=top) current=sec.getAttribute('id');
  });
  navLinks.forEach(a=>{
    a.classList.toggle('active',a.getAttribute('href')==='#'+current);
  });
},{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// ---------- Typing effect: roles ----------
const roles=["Data Analyst","Business Analyst","SQL Developer","Python Developer","Power BI Developer","ML Enthusiast"];
const roleEl=document.getElementById('role-line');
let ri=0, ci=0, deleting=false;
function typeRole(){
  const word=roles[ri];
  if(!deleting){
    ci++;
    if(ci>word.length){ deleting=true; setTimeout(typeRole,1400); return; }
  } else {
    ci--;
    if(ci===0){ deleting=false; ri=(ri+1)%roles.length; }
  }
  roleEl.innerHTML = word.substring(0,ci) + '<span class="cursor">&nbsp;</span>';
  setTimeout(typeRole, deleting?45:85);
}
typeRole();

// ---------- Terminal signature animation ----------
const termLines=[
  {html:'<span class="kw">SELECT</span> insight\n<span class="kw">FROM</span> raw_data\n<span class="kw">WHERE</span> value = <span class="str">\'actionable\'</span>;'},
  {html:'<span class="out">&gt; 1,015 rows analyzed</span>\n<span class="out">&gt; 3 anomalies flagged</span>\n<span class="out">&gt; dashboard.pbix updated</span>'},
];
const termBody=document.getElementById('term-body');
let termIdx=0;
function typeTerminal(){
  const text=termLines[termIdx].html;
  let i=0;
  termBody.innerHTML='';
  const chars = text.split('');
  function step(){
    if(i<=chars.length){
      termBody.innerHTML = chars.slice(0,i).join('') + '<span class="term-cursor"></span>';
      i+=2;
      setTimeout(step,18);
    } else {
      setTimeout(()=>{ termIdx=(termIdx+1)%termLines.length; typeTerminal(); },2200);
    }
  }
  step();
}
typeTerminal();

// ---------- Scroll reveal ----------
const revealEls=document.querySelectorAll('.reveal');
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
},{threshold:0.15});
revealEls.forEach(el=>io.observe(el));

// ---------- Skill bars ----------
const bars=document.querySelectorAll('.bar-fill');
const barIo=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.style.width=e.target.dataset.w+'%'; barIo.unobserve(e.target); }
  });
},{threshold:0.4});
bars.forEach(b=>barIo.observe(b));

// ---------- Counters ----------
const counters=document.querySelectorAll('.stat-card .num');
const countIo=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el=e.target; const target=+el.dataset.count; let cur=0;
      const step=Math.max(1,Math.ceil(target/40));
      const t=setInterval(()=>{
        cur+=step;
        if(cur>=target){cur=target;clearInterval(t);}
        el.textContent=cur;
      },30);
      countIo.unobserve(el);
    }
  });
},{threshold:0.5});
counters.forEach(c=>countIo.observe(c));

// ---------- Contact form (mailto fallback, no backend) ----------
const form=document.getElementById('contact-form');
const status=document.getElementById('form-status');
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const inputs=form.querySelectorAll('input,textarea');
  const name=inputs[0].value, email=inputs[1].value, subject=inputs[2].value||'Portfolio contact', message=inputs[3].value;
  const body=encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href=`mailto:dwivedi1602@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  status.textContent='Opening your email app…';
});

document.getElementById('year').textContent=new Date().getFullYear();