const cockpit=document.createElement('canvas');
cockpit.hidden=true;cockpit.tabIndex=0;cockpit.setAttribute('aria-label','תא הנהג בתלת־ממד. חצים לשינוי כיוון, פלוס ומינוס לזום');
cabin.append(cockpit);
let renderCab,loadingCab,yaw,pitch,lens;
function cabScale(k){lens=clamp(lens*k,.88,2.4);renderCab?.()}
function look(dx,dy){yaw=clamp(yaw+dx,-.56,.68);pitch=clamp(pitch+dy,-.35,.09);renderCab?.()}
cockpit.onkeydown=e=>{
 const a={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowDown:[0,-.06],ArrowUp:[0,.06]}[e.key];
 if(a)look(...a);else if(e.key==='Home')openCab();else if(['+','=','-'].includes(e.key))cabScale(e.key==='-'?.84:1.19);else return;e.preventDefault()
};
async function openCab(){
 yaw=.135;pitch=-.202;lens=1;shot.hidden=false;cockpit.hidden=true;shot.src=cabs[Math.max(0,grade-1)];shot.className='dash';shot.style.transform='none';
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===7));
 info.textContent='מבט ממושב הנהג · הדמיה להמחשה, האבזור משתנה לפי הגרסה';
 hint.textContent='טוענים את תא הנהג בתלת־ממד…';
 try{await (loadingCab??=setupCab());if(active!==7)return;
 shot.hidden=true;cockpit.hidden=false;renderCab();flash(cockpit);
 hint.textContent='גררו כדי להביט לצדדים ולמעלה או למטה · ‎+ / −‎ לשינוי המרחק'
 }catch(e){console.warn(e);buttons[7].hidden=true;buttons[7].disabled=true;if(active===7){showView(4);hint.textContent='תלת־ממד אינו זמין כרגע · מוצג צילום תא הנהג'}}
}
async function setupCab(){
 const gl=cockpit.getContext('webgl2',{antialias:true,alpha:false});if(!gl)throw Error('WebGL2');
 const res=await fetch('cabin.gz');if(!res.ok)throw Error(res.status);
 let data=await res.arrayBuffer();if(new Uint8Array(data)[0]===31)data=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const count=new DataView(data).getUint32(0,true),offset=4+14*count,total=(data.byteLength-offset)/4;
 if(count!==470087||total!==1971654)throw Error('cabin geometry');
 const pr=gl.createProgram();
 function attach(type,src){let sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(pr,sh)}
 attach(gl.VERTEX_SHADER,`
 layout(location=0) in vec4 p;layout(location=1) in vec3 norm;
 uniform vec3 f,r,u;uniform vec2 proj;out vec3 n,v;flat out float id;
 void main(){v=p.xyz*.01;n=norm;id=p.w;vec3 d=v-vec3(-71.,145.,17.);
 float z=dot(d,f);gl_Position=vec4(dot(d,r)*proj.x,dot(d,u)*proj.y,z*1.011-2.01,z);}`);
 attach(gl.FRAGMENT_SHADER,`
 in vec3 n,v;flat in float id;out vec4 color;
 void main(){
 vec3 V=normalize(vec3(-71.,145.,17.)-v),N=normalize(n+vec3(.0001));if(dot(V,N)<0.)N=-N;
 vec3 R=reflect(-V,N);
 float grain=fract(52.982*fract(dot(floor(v.xy*6.+v.z*vec2(3.,5.)),vec2(.06711,.005837))));
 float sun=max(dot(N,normalize(vec3(-.76,1.,-.28))),0.);
 float edge=pow(1.-max(0.,dot(V,N)),3.);
 float spec=smoothstep(.32,.93,R.y);
 vec3 base=vec3(.178,.187,.20);
 if(id==34.||id>=68.&&id<=75.)base=vec3(.119,.124,.135);
 if(id==26.||id==50.||id==14.)base=vec3(.035,.061,.08)+.09*spec;
 if(id==33.||id==51.||id==35.||id==43.||id==21.||id==41.||id==61.)base=vec3(.295,.313,.34)+.24*spec;
 if(id==92.||id==93.){color=vec4(mix(vec3(.87,.839,.78),vec3(.66,.768,.85),smoothstep(130.,166.,v.y)),1.);return;}
 float light=.54+.38*N.y+.59*sun+.2*abs(N.z);
 if(id==35.||id==43.)base*=.62;vec3 col=(base*light+.12*edge+.062*spec+.023*(grain-.5))*mix(.45,1.,smoothstep(102.,127.,v.y));
 color=vec4(col,1.);}`);
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 for(const [target,bytes] of [[gl.ARRAY_BUFFER,new Uint8Array(data,4,offset-4)],[gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(data,offset)]]){
 gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,bytes,gl.STATIC_DRAW)}
 for(let i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i?3:4,gl.SHORT,!!i,14,i*8)}
 gl.enable(gl.DEPTH_TEST);gl.clearColor(.043,.045,.052,1);
 const loc=s=>gl.getUniformLocation(pr,s);
 renderCab=()=>{if(active!==7||cockpit.hidden)return;
 let d=Math.min(devicePixelRatio,1.8),w=Math.round(cockpit.clientWidth*d),h=Math.round(cockpit.clientHeight*d);if(!w||!h)return;
 if(cockpit.width!==w||cockpit.height!==h){cockpit.width=w;cockpit.height=h}
 let c=Math.cos(yaw),s=Math.sin(yaw),a=Math.sin(pitch),b=Math.cos(pitch);
 gl.uniform3f(loc('f'),-c*b,a,-s*b);gl.uniform3f(loc('r'),s,0,-c);gl.uniform3f(loc('u'),c*a,b,s*a);
 let k=lens*Math.max(.82*w,1.32*h);gl.uniform2f(loc('proj'),k/w,k/h);
 gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,Math.max(0,Math.round(h*.5-k*(Math.tan(pitch)+.136)*.5)),w,h);gl.clearColor(.82,.86,.89,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);gl.clearColor(.043,.045,.052,1);gl.drawElements(gl.TRIANGLES,total,gl.UNSIGNED_INT,0)};
 new ResizeObserver(renderCab).observe(cockpit);
 cockpit.onwebglcontextlost=()=>{if(active===7)showView(4);buttons[7].disabled=true}
}
