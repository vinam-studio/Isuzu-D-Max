const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,ptr=$('#pointer');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
document.addEventListener('pointermove',e=>{document.body.classList.add('custom');ptr.style.left=e.clientX+'px';ptr.style.top=e.clientY+'px';ptr.style.visibility='visible';let a=e.target.closest('button,a,canvas,summary,input');ptr.classList.toggle('on',!!a);ptr.textContent=a?a.matches('canvas')?'↔':a.matches('input')?'Ⅰ':a.matches('summary')?a.parentNode.open?'−':'+':'•':''});
document.documentElement.onmouseleave=()=>{ptr.style.visibility='hidden'}}
ptr.style.visibility='hidden';
if(!reduce){let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}}));all('.reveal').forEach(el=>{el.classList.add('waiting');io.observe(el)})}
const cv=$('.stage canvas'), tools=all('.tools button'),buttons=all('.controls button'),info=$('#focusText'),hint=$('#hint');
let views=[[-2.31,.141,0,91,0,1.01],[-1.76,.082,-245,86,0,2.32],[-2.88,.085,-174,42,-81,3.34],[2.26,.72,177,99,0,1.69]],texts=[info.textContent,'זווית גישה של 30.5° ומרווח גחון של 240 מ״מ עוזרים להתמודד עם מדרגות סלע בעלייה','חישוקי אלומיניום בקוטר 18 אינץ׳ עם צמיגי 265/60R18. הצמיגים הגבוהים עוזרים לספוג את אי הסדירות של השביל','יותר מטון כושר העמסה ו-1,530 מ״מ בין דפנות הארגז. מקום לכלים של השבוע ולציוד של סוף השבוע'];
let now=views[0].slice(),goal=now.slice(),pan=false,drag,draw,frame=0;
let motion;
function loop(ts){frame=0;if(motion){
 let q=Math.min(1,Math.max(0,(ts-motion.t)/motion.duration)),u=q*q*q*(q*(6*q-15)+10);
 now=motion.from.map((v,i)=>v+u*(goal[i]-v));
 now[5]-=motion.dolly*Math.sin(Math.PI*u);
 draw?.();if(q<1)wake();else motion=null;return
}let moving=false;now=now.map((v,i)=>{let d=goal[i]-v;if(reduce||Math.abs(d)<.0005)return goal[i];moving=true;return v+d*(drag ? .36 : .115)});draw?.();if(moving)wake()}
function wake(){if(!frame)frame=requestAnimationFrame(loop)}
function mode(b){pan=b;cv.style.touchAction=b?'none':'pan-y';tools[2].setAttribute('aria-pressed',b);hint.textContent=b?'גררו להזזה · לחצו שוב על כפתור ההזזה לחזרה לסיבוב':'גררו לסיבוב · לחצו על ‎+‎ או ‎−‎ לשינוי המרחק'}
function pick(i){mode(false);
if(!reduce)motion={from:now.slice(),t:performance.now(),duration:i===3?1380:1120,dolly:Math.max(0,Math.min(now[5],views[i][5])-1)*.85};
if(!reduce)info.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'});goal=views[i].slice();goal[0]+=Math.round((now[0]-goal[0])/(2*Math.PI))*2*Math.PI;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));info.textContent=texts[i];wake()}
buttons.forEach((b,i)=>b.onclick=()=>pick(i));const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
function zoom(k){if(motion){motion=null;goal=now.slice()}goal[5]=clamp(goal[5]*k,.72,5);wake()}
tools[0].onclick=()=>zoom(1.23);tools[1].onclick=()=>zoom(1/1.23);tools[2].onclick=()=>mode(!pan);tools[3].onclick=()=>pick(0);
cv.ondblclick=()=>showView(0);cv.onpointerdown=e=>{if(drag)return;motion=null;cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];goal=now.slice()};
cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=()=>{drag=null;wake()};
cv.onpointermove=e=>{if(!drag)return;let x=e.clientX-drag[0],y=e.clientY-drag[1];drag=[e.clientX,e.clientY];let t=goal[0];if(pan||e.shiftKey){let k=620/cv.clientWidth/goal[5];goal[2]=clamp(goal[2]-Math.cos(t)*x*k,-280,280);goal[3]=clamp(goal[3]+y*k,-10,195);goal[4]=clamp(goal[4]+Math.sin(t)*x*k,-125,125)}else{goal[0]-=x*.009;goal[1]=clamp(goal[1]+y*.006,.035,1.43)}wake()};
cv.onkeydown=e=>{if(motion){motion=null;goal=now.slice()}switch(e.key){case 'Home':pick(0);break;case 'ArrowLeft':goal[0]+=.2;break;case 'ArrowRight':goal[0]-=.2;break;case 'ArrowUp':goal[1]=Math.min(1.4,goal[1]+.12);break;case 'ArrowDown':goal[1]=Math.max(.03,goal[1]-.12);break;case '+':case '=':zoom(1.2);break;case '-':zoom(.83);break;default:return}e.preventDefault();wake()};
const grades=['LS+','S+','LS PREMIUM','LSE PREMIUM'],pal=['לבן','לבן פנינה','אפור ירקרק מטאלי','כסף מטאלי','אפור כהה','שחור'],chips=['#f7f7f7','#f7efd9','#5a736d','#adb1b5','#49515d','#181a1f'],paints=[[.91,.916,.92],[.95,.91,.825],[.29,.377,.355],[.665,.676,.70],[.274,.309,.362],[.076,.081,.093]];
const promos=['פנסי הלוגן וידיות בגוון טיטניום מוכסף','פגושים באפור כהה וידיות שחורות','תאורת LED וידיות בגימור כרום','תאורת LED וידיות בגימור אפור כהה מטאלי'];
const renders=['studio0.webp','studio1.webp','studio2.webp','studio3.webp','studio4.webp','studio5.webp'];
const cabin=$('.inside'),shot=$('#cabShot'),poster=$('.backup'),stage=$('.stage');
let grade=3,tone=2,paint=paints[tone].slice(),active=0,loaded=false,failed=false,cabZoom=1,cabX=0,cabY=0,hold,paintFrame;
const viewer=$('.viewer'),bar=$('.modepick'),modes=all('.modepick button'),expand=$('#expand'),head=$('header'),burger=$('#burger'),cabs=['interior0.webp','interior1.webp','interior2.webp'];
let studio=true,lastSection='',lastPoint=null;
function flash(el){if(!reduce)el.animate([{opacity:.12,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:440,easing:'cubic-bezier(.2,.8,.25,1)'})}
function selectMode(k){
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));bar.style.setProperty('--mode',k);stage.classList.toggle('studio',k===0);
 buttons.forEach((b,i)=>b.hidden=b.disabled||k===0||(k===1?i>3:i<4));$('.controls').hidden=k===0;
 $('.tools').hidden=k===0||k===1&&!loaded;
}
function studioView(){
 studio=true;motion=null;drag=null;hold=null;active=0;now=views[0].slice();goal=now.slice();cabin.hidden=cv.hidden=true;poster.hidden=false;selectMode(0);flash(poster);
 info.textContent='בחרו את הצבע שלכם, עברו לסיבוב חופשי או הציצו לתא הנהג';
 hint.textContent=failed?'תצוגת סטודיו · סיבוב חופשי אינו זמין במכשיר זה':'גררו את הרכב למעבר לתצוגת 360°';
}
function refreshCab(){
 const src=active===5?'shift.webp':active===6?'helm.webp':cabs[Math.max(0,grade-1)];
 shot.src=src;shot.className=active===5?'gear':active===6?'gauge':'dash';shot.alt=buttons[active].textContent;
}
modes[0].onclick=studioView;modes[1].onclick=()=>showView(0);modes[2].onclick=()=>showView(4);
poster.onpointerdown=e=>{if(!failed&&studio){lastPoint=[e.clientX,e.clientY];poster.setPointerCapture(e.pointerId)}};
poster.onpointermove=e=>{if(lastPoint&&loaded&&Math.abs(e.clientX-lastPoint[0])>6){let origin=lastPoint;lastPoint=null;showView(0);motion=null;now=views[0].slice();goal=now.slice();cv.setPointerCapture(e.pointerId);drag=origin;cv.onpointermove(e);wake()}};
poster.onpointerup=()=>{if(lastPoint&&!failed)showView(0);lastPoint=null};poster.onpointercancel=()=>lastPoint=null;
function wide(on){
 viewer.classList.toggle('full',on);document.body.classList.toggle('locked',on);expand.setAttribute('aria-pressed',on);expand.setAttribute('aria-label',on?'יציאה מתצוגה מורחבת':'הרחבת התצוגה');
 expand.innerHTML=on?'<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>';
 for(const el of all('header,#top,.heading,.choice,#details,#lead,.eco,footer'))el.inert=on;
 expand.focus({preventScroll:true});wake();
}
expand.onclick=()=>wide(!viewer.classList.contains('full'));
function menu(on){head.classList.toggle('menu',on);burger.setAttribute('aria-expanded',on);burger.setAttribute('aria-label',on?'סגירת תפריט':'פתיחת תפריט')}
burger.onclick=()=>menu(!head.classList.contains('menu'));
document.addEventListener('click',e=>{if(!burger.contains(e.target)&&head.classList.contains('menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(viewer.classList.contains('full'))wide(false);else if(head.classList.contains('menu')){menu(false);burger.focus()}}});
function progress(){
 head.classList.toggle('scrolled',scrollY>36);head.style.setProperty('--page',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
 let current=all('main>section').filter(el=>el.getBoundingClientRect().top<innerHeight*.38).pop()?.id;
 if(current!==lastSection){all('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+current));lastSection=current}
}
addEventListener('scroll',progress,{passive:true});progress();

function choose(g,t){
 let changed=t!==tone,trimChange=g!==grade;
 grade=g;tone=t;
 const power=g?'4×4':'4×2',lit=g?'9':'8.8',name=grades[g]+' · '+power,flavor=pal[t]+(t===1?' בתוספת תשלום':'');
 $('#specLine').textContent=promos[g]+' · '+lit+' ליטר ל-100 ק״מ · דרגת זיהום 15';
 $('#colorName').textContent=flavor;$('#selection').textContent='הבחירה שלכם  /  ⁦'+name+'⁩  ·  '+pal[t];
 if(changed||!poster.getAttribute('src'))poster.src=renders[t];if(changed&&studio)flash(poster);if(trimChange){flash($('#specLine'));if(active===4){refreshCab();flash(cabin)}}poster.alt='הדמיית D-MAX בצבע '+pal[t];
 all('#trims button').forEach((b,j)=>b.setAttribute('aria-pressed',g===j));
 all('#colors button').forEach((b,j)=>b.setAttribute('aria-pressed',t===j));
 all('tbody tr').forEach((b,j)=>b.classList.toggle('selected',g===j));
 let from=paint.slice(),at=performance.now();cancelAnimationFrame(paintFrame);
 function step(ts){let u=reduce?1:clamp((ts-at)/420,0,1);paint=from.map((v,i)=>v+(paints[t][i]-v)*u*u*(3-2*u));if(!cabin.hidden||!loaded||studio){paint=paints[t].slice();return}wake();if(u<1)paintFrame=requestAnimationFrame(step)}
 step(at);
}
grades.forEach((name,i)=>{
 let b=document.createElement('button');b.innerHTML=name+'<span>'+(i?'4×4':'4×2')+'</span>';b.onclick=()=>choose(i,tone);$('#trims').append(b);
 let tr=document.createElement('tr');tr.innerHTML='<td dir="ltr">'+name+' · '+(i?'4×4':'4×2')+'</td><td>'+(i?'9':'8.8')+'</td><td>15</td><td>'+(i<2?'3':'6')+'</td>';$('tbody').append(tr)
});
pal.forEach((name,i)=>{let b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--paint',chips[i]);b.onclick=()=>{if(active>3)studioView();choose(grade,i)};$('#colors').append(b)});
['005533','006637','007738','00893e','009a42','00a84b','95bd38','efdd15','fdc219','fb9a18','fa7a1b','f75623','e53729','d42626','ad111b'].forEach((c,i)=>{let el=document.createElement('b');el.textContent=i+1;el.style.background='#'+c;el.style.color=i<6||i>11?'#fff':'#161616';$('.scale').append(el)});
const cabLabels=['הגה מתכוונן לגובה ולעומק, כך שאפשר למצוא תנוחת נהיגה נוחה גם בדרך ארוכה','תיבה אוטומטית עם שמונה הילוכים לנסיעה חלקה בין הפקקים בעיר לכביש הפתוח','מהירות הנסיעה וסל״ד המנוע מול העיניים, במבט אחד דרך ההגה'];
function moveCab(){
 const scale=cabZoom*(active===6?1.88:1),w=cabin.clientWidth,h=cabin.clientHeight;
 cabX=clamp(cabX,-(scale-1)*w/2,(scale-1)*w/2);cabY=clamp(cabY,-(scale-1)*h*(active===6?.81:.5),(scale-1)*h*(active===6?.19:.5));
 shot.style.transform='translate('+cabX+'px,'+cabY+'px) scale('+scale+')'
}
function showView(i){
 if(i<=3&&failed)return studioView();if(i<=3)requestModel();
 let entering=studio||active>3;studio=false;selectMode(i<=3?1:2);
 active=i;let inside=i>3;hold=null;drag=null;motion=null;mode(false);
 cockpit.hidden=true;shot.hidden=false;
 cabin.hidden=!inside;cv.hidden=inside||failed||!loaded;poster.hidden=inside||loaded;
 tools[2].disabled=inside;tools[2].style.display=inside||failed?'none':'';tools[0].hidden=tools[1].hidden=failed&&!inside;
 if(i===7)return openCab();
 if(!inside){pick(i);if(!loaded)hint.textContent='התלת-ממד בטעינה, אפשר להמשיך לבחור צבע';else if(entering)flash(cv);if(failed)hint.textContent='הדמיית סטודיו · סיבוב חופשי דורש תמיכת WebGL 2';return}
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));info.textContent=cabLabels[i-4];
 refreshCab();
 cabZoom=i===5?1.35:1;cabX=cabY=0;moveCab();hint.textContent='צילום להמחשה · הגדילו וגררו כדי לראות פרטים · האבזור משתנה לפי הגרסה';
 if(!reduce)cabin.animate([{opacity:0,transform:'translateY(8px) scale(.975)'},{opacity:1,transform:'none'}],{duration:530,easing:'cubic-bezier(.2,.7,.25,1)'})
}
buttons.forEach((b,i)=>b.onclick=()=>showView(i));
tools[3].onclick=()=>showView(active===7?7:active>3?4:0);
tools.slice(0,2).forEach((b,i)=>b.onclick=()=>{let k=i?1/1.21:1.21;if(active===7)return cabScale(k);if(active<4)return zoom(k);cabZoom=clamp(cabZoom*k,1,3);moveCab()});
cabin.onpointerdown=e=>{hold=[e.clientX,e.clientY];cabin.setPointerCapture(e.pointerId)};
cabin.onpointermove=e=>{if(!hold)return;if(active===7){look((hold[0]-e.clientX)*.004,(e.clientY-hold[1])*.004);hold=[e.clientX,e.clientY];return}cabX+=e.clientX-hold[0];cabY+=e.clientY-hold[1];hold=[e.clientX,e.clientY];moveCab()};
cabin.onlostpointercapture=cabin.onpointerup=cabin.onpointercancel=()=>hold=null;
function story(i){
 all('.story').forEach((el,j)=>{el.classList.toggle('open',j===i);el.querySelector('button').setAttribute('aria-expanded',j===i);el.querySelector('div').setAttribute('aria-hidden',j!==i)});
 all('.art img').forEach((el,j)=>{el.classList.toggle('current',j===i);el.setAttribute('aria-hidden',j!==i)})
}
all('.story button').forEach((b,i)=>b.onclick=()=>story(i));story(0);choose(grade,tone);studioView();
const form=$('form');form.oninput=()=>{form.classList.remove('done');$('form small').textContent='טופס הדגמה בלבד, הפרטים אינם נשמרים או נשלחים'};
form.onsubmit=e=>{e.preventDefault();let [a,b]=all('input'),s=$('form small');if(a.value.trim().length<2){a.focus();s.textContent='נשמח לדעת איך קוראים לך'}else if(!/^(05|9725)\d{8}$/.test(b.value.replace(/[\s()+-]/g,''))){b.focus();s.textContent='כדאי לבדוק את מספר הנייד שהזנת'}else{form.reset();form.classList.add('done');s.textContent='הפרטים תקינים, זו הדגמה בלבד ולא נשלחה בקשה לנסיעת מבחן'}};
if(!reduce){
 const layer=$('#dust'),ctx=layer.getContext('2d');let last=0;
 function size(){layer.width=innerWidth;layer.height=innerHeight}size();addEventListener('resize',size);
 const motes=Array.from({length:innerWidth>800?88:43},()=>[Math.random(),Math.random(),.2+Math.random(),Math.random()*6]);
 function dust(t){requestAnimationFrame(dust);if(t-last<32)return;last=t;let w=layer.width,h=layer.height;ctx.clearRect(0,0,w,h);
 for(let [x,y,r,p] of motes){let a=(x*w+t*.026*r)%(w+30)-15,b=((y*h+Math.sin(t*.00062+p)*29-t*.009*r)%(h+60)+h+60)%(h+60)-30;ctx.fillStyle='rgba(222,184,137,'+(.16+.26*r)+')';ctx.beginPath();ctx.ellipse(a,b,r*1.8,r*.71,-.34,0,Math.PI*2);ctx.fill()}}
 requestAnimationFrame(dust)
}

async function start(){
let gl=cv.getContext('webgl2',{alpha:true,antialias:true});if(!gl)throw Error('GPU');
async function unpack(url){let data;
if(url.startsWith('data:')){const raw=atob(url.slice(url.indexOf(',')+1)),a=new Uint8Array(raw.length);for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(i);data=a.buffer}else{data=await (await fetch(url)).arrayBuffer()}
if(new Uint8Array(data)[0]===31&&new Uint8Array(data)[1]===139)data=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
return data}
let [data,map]=await Promise.all([unpack('terrain.gz'),unpack('light.bin')]);
if(map.byteLength!==1572864)throw Error("studio map");const N=new Uint32Array(data,0,1)[0],offset=4+14*N;
let program=gl.createProgram();
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
shader(gl.VERTEX_SHADER,`
layout(location=0) in vec4 pos;layout(location=1) in vec3 normal;
uniform vec3 center,eye,side,up;uniform vec2 scale;uniform bool floorPass;
out float baked;out float ao;out vec3 v,n;flat out float m;
void main(){v=pos.xyz*.01;n=normal;m=mod(pos.w,16.);ao=mod(floor(pos.w/16.),32.)/31.;baked=floor(pos.w/512.)/63.;
if(floorPass){v=vec3((gl_VertexID%2==0?-380.:380.),0.,(gl_VertexID<2?-180.:180.));m=9.;}
vec3 p=v-center;float z=dot(p,eye);float w=1.-z/1140.;
gl_Position=vec4(vec2(dot(p,side),dot(p,up))*scale,-z/1250.,w);}`);
shader(gl.FRAGMENT_SHADER,`
uniform vec3 paint;uniform float grade;uniform sampler2D env;in float baked;in float ao;in vec3 v,n;flat in float m;uniform vec3 eye,center;out vec4 color;
void main(){
if(m==9.){float a=length(v.xz/vec2(308.,119.));float b=length((abs(v.xz+vec2(18.,0.))-vec2(156.,78.))/vec2(53.,24.));float contact=length((abs(v.xz+vec2(17.5,0.))-vec2(156.25,78.))/vec2(22.,14.));
float sh=.32*exp(-2.1*a*a)+.39*(1.-smoothstep(.4,1.,a))+.38*exp(-2.4*b*b)+.6*exp(-2.2*contact*contact);color=vec4(0.,0.,0.,min(1.,sh));return;}
vec3 N=normalize(n+vec3(.00001)),V=normalize(1140.*eye+center-v);if(dot(N,V)<0.)N=-N;
vec3 r=reflect(-V,N);
vec2 uv=vec2(atan(r.z,r.x)*.159155+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
vec3 envLight=textureLod(env,uv,2.75).rgb;
vec3 gloss=textureLod(env,uv,1.).rgb;
float nv=clamp(dot(N,V),0.,1.);
float rim=pow(1.-nv,3.);
float key=max(0.,dot(N,normalize(vec3(-.6,.82,.32))));
float diffuse=.43+.24*N.y+.16*key+.074*abs(N.z)+.24*baked;
float horizon=r.y+.00065*(v.y-110.);
float soft=exp(-pow(abs(horizon-.35)*5.,2.));
float studio=smoothstep(.48,.55,horizon)*(1.-smoothstep(.68,.85,horizon));
float glint=pow(max(0.,dot(r,normalize(vec3(-.56,.7,.44)))),34.);
float shade=clamp(ao,0.,1.);
vec3 light=vec3(.94,.98,1.)*(.26*soft+.26*studio+.58*glint+.23*rim);
vec3 col=vec3(.14,.148,.158)*diffuse+.19*light;
if(m==1.||m==12.){
 vec3 coat=paint;
 if(m==12.&&(grade==1.||(grade==3.&&v.x< -190.&&v.y<58.)))coat=vec3(.17,.185,.20);
 
 float sheen=.14+.26*rim+.12*(1.-coat.r);
 float strip=exp(-abs(horizon-.27)*34.)*smoothstep(.1,.7,abs(N.z));
 light+=vec3(.68,.79,.96)*strip*sheen*2.1;
 vec3 linearPaint=pow(coat,vec3(2.2));
 vec3 specular=pow(max(vec3(.001),gloss),vec3(2.2));
 float fresnel=.045+.42*pow(1.-nv,5.);
 vec3 wall=vec3(.96,.98,1.)*(.34+.66*smoothstep(-.18,.38,horizon));
 vec3 lit=linearPaint*(.18+.76*diffuse+.22*envLight+.28*baked)+
 (fresnel+.085*linearPaint)*specular*(.45+1.75*studio)+.039*light+.023*wall;
 col=pow(max(lit,vec3(.0001)),vec3(.4545));
 col+=.012*vec3(.88,.92,1.)*key;
 col*=.69+.31*shade;col=mix(col,vec3(.98),.15*rim);
 col=col/(vec3(1.)+.56*max(col-vec3(.79),vec3(0.)));
}else if(m==2. || (m==0.&&v.x< -63.&&v.x> -142.&&v.y>126.&&abs(v.z)<71.)){
 col=mix(vec3(.044,.059,.071),vec3(.18,.224,.265),smoothstep(-.5,1.,r.y))+.19*light+.085*rim+.23*gloss+.075*envLight;
}else if(m==3.||m==5.){
 col=(m==3.?vec3(.56,.58,.62):vec3(.31,.328,.35))*(.5+.58*smoothstep(-.05,.2,horizon))+.87*light;
 col*=.36+.42*shade+.34*baked;
 col+=.35*gloss;
}else if(m==11.||m==13.){
 float metal=m==11.?(grade==0. ? .48 : grade==1. ? .08 : grade==2. ? .78 : .21):(grade==2. ? .65 : .22);
 col=(vec3(.52)+envLight*.82)*metal*(.51+.49*shade)+light*.31;
}else if(m==4.){col=vec3(.69,.027,.044)*diffuse+.68*light;}
else if(m==6.){
 float dx=v.x+(v.x<0.?173.75:-138.75),dy=v.y-39.;
 float tread=abs(sin(atan(dy,dx)*52.+abs(v.z)*.27));
 float groove=smoothstep(36.,38.,length(vec2(dx,dy)))*(1.-smoothstep(.08,.24,tread));
 float radius=length(vec2(dx,dy));
 float bead=exp(-pow(abs(radius-26.1)*5.,2.))+exp(-pow(abs(radius-34.5)*5.,2.));
 col=vec3(.13,.132,.135)*(.69+.37*key+.23*N.y-.13*groove+.42*baked+.16*bead)+.043*light;
}else if(m==7.){col=vec3(.63,.69,.73)+gloss*.32+light*.2; }
else if(m==8.){col=vec3(.05);}
else {col*=.36+.42*shade+.34*baked;}
float grain=fract(52.982*fract(dot(floor(v.xy*8.+v.z*vec2(4.,7.)),vec2(.06711,.005837))));
if(m==6.||m==0.||m==1.||m==12.)col+=(grain-.5)*(m==6.?.029:.011)*smoothstep(1.,4.,1./max(.001,length(fwidth(v))));
col*=.55+.45*smoothstep(0.,42.,v.y);
color=vec4(col,1.);}`);
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
let loc=n=>gl.getUniformLocation(program,n);
function buf(t,d){gl.bindBuffer(t,gl.createBuffer());gl.bufferData(t,d,gl.STATIC_DRAW)}
buf(gl.ARRAY_BUFFER,new Uint8Array(data,4,14*N));buf(gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(data,offset));
for(let i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i?3:4,gl.SHORT,!!i,14,i*8)}
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB8,1024,512,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array(map));gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(loc('env'),0);
gl.enable(gl.DEPTH_TEST);
draw=()=>{let d=Math.min(devicePixelRatio,drag?1.15:1.8),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
gl.uniform3fv(loc('paint'),paint);gl.uniform1f(loc('grade'),grade);gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
let [a,b,x,y,z,k]=now,S=Math.sin(a),C=Math.cos(a),s=Math.sin(b),c=Math.cos(b),p=Math.min(w/615,h/355)*k*2;
gl.uniform3f(loc('eye'),S*c,s,C*c);gl.uniform3f(loc('side'),C,0,-S);gl.uniform3f(loc('up'),-S*s,c,-C*s);gl.uniform3f(loc('center'),x,y,z);gl.uniform2f(loc('scale'),p/w,p/h);
gl.uniform1i(loc('floorPass'),1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(loc('floorPass'),0);gl.drawElements(gl.TRIANGLES,(data.byteLength-offset)/4,gl.UNSIGNED_INT,0)};
loaded=true;if(!studio&&active<4){poster.hidden=true;cv.hidden=false;selectMode(1);mode(false);draw();}if(!reduce&&!cv.hidden)cv.animate([{opacity:.35},{opacity:1}],{duration:400});new ResizeObserver(wake).observe(cv);cv.onwebglcontextlost=()=>fallback()}
function fallback(e){console.warn(e);loaded=false;failed=true;modes[1].disabled=true;modes[1].textContent='360° לא זמין';if(active<4)studioView();cv.hidden=true}
var started;
function requestModel(){if(started)return;started=true;start().catch(fallback)}
if('IntersectionObserver' in window){let loadView=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){requestModel();loadView.disconnect()}},{rootMargin:'350px'});loadView.observe(viewer)}else requestModel()
