// Living photo: the still image is redrawn with drifting clouds, moving grass, smoke, lamp flicker and stars.
{
const box=document.getElementById('home'),still=document.getElementById('still'),cv=document.getElementById('scene'),btn=document.getElementById('mo');
still.src=SCENE.photo;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let on=!calm.matches,seen=true,gl,U,raf=0,last=0,mx=0,my=0,sx=0,sy=0,t0=performance.now(),slow=0,scale=1;
try{const s=localStorage.getItem('plan2027-motion');if(s)on=s==='1'}catch{}
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D P,M;uniform vec2 R,m;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float F(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
 float ar=R.x/R.y,ia=16./9.;vec2 f=ar<ia?vec2(ar/ia,1.):vec2(1.,ia/ar);
 float z=1.035-.018*sin(t*.07);
 vec2 u=(1.-f)*vec2(.87,.5)+v*f;u=(u-vec2(.6,.5))/z+vec2(.6,.5);
 vec3 k=texture2D(M,u).rgb;
 float g=smoothstep(.56,1.,u.y),dp=mix(.15+g,.55,k.r);
 u+=m*vec2(.009,.004)*dp;k=texture2D(M,u).rgb;
 float w=(n(vec2(u.x*7.-t*.55,u.y*5.))-.35)*(1.-k.r)*g;
 u.x+=(sin(u.x*95.+u.y*50.+t*1.9)*.0011+.0022*sin(t*.8+u.x*9.))*w*1.8;
 float a=fract(t*.022),b=fract(a+.5);vec2 q=vec2(.055,.004)*k.g;
 vec3 c=mix(texture2D(P,u-q*(a-.5)).rgb,texture2D(P,u-q*(b-.5)).rgb,abs(a*2.-1.));
 vec2 s=vec2(u.x*ia,u.y);
 vec2 e=s*62.,id=floor(e);float r=h(id);vec2 o=vec2(h(id+3.),h(id+9.))*.7+.15;
 float st=step(.86,r)*smoothstep(.09*(.5+r*.6),.0,length(fract(e)-o))*(.45+.55*sin(t*(.8+2.*h(id+5.))+r*60.));
 c+=vec3(1.,.93,.86)*max(st,0.)*smoothstep(.40,.04,u.y)*(1.-k.r)*.75;
 float cy=floor(t/13.),ct=fract(t/13.)*13.;vec2 A=vec2(.2+.7*h(vec2(cy,2.)),.04+.1*h(vec2(cy,5.)))*vec2(ia*.55,1.)+vec2(.55,.24)*ct*.75,D=normalize(vec2(.55,.24)),l=s-A;
 float al=dot(l,D);c+=vec3(1.,.92,.85)*smoothstep(.0022,0.,abs(l.x*D.y-l.y*D.x))*smoothstep(-.16,0.,al)*step(al,0.)*smoothstep(.75,.2,ct)*(1.-k.r)*k.b;
 float hz=F(vec2(u.x*5.-t*.035,u.y*22.+t*.02))*smoothstep(.49,.55,u.y)*smoothstep(.68,.57,u.y)*(1.-k.r);
 c+=vec3(.34,.16,.19)*hz*.42;
 float fl=.72+.28*n(vec2(t*2.6,1.))+.1*n(vec2(t*9.,4.));
 vec2 dl=(u-vec2(.735,.59))*vec2(ia,1.);float gl=exp(-dot(dl,dl)*60.);
 c*=1.+gl*(fl-.75)*1.5;c+=vec3(1.,.42,.12)*gl*fl*.13;
 vec2 G=(u-vec2(.735,.70))*vec2(ia*1.1,3.4);c+=c*vec3(2.2,1.,.35)*exp(-dot(G,G)*22.)*fl*(1.-k.r);
 float y=(.315-u.y)/.3;
 if(y>0.&&y<1.2){float dr=.03*y*y+.02*(F(vec2(y*2.4-t*.16,t*.05))-.45)*(1.+y*3.),x=(u.x-.784+dr)*ia,wd=.012+.075*y;
  float sm=exp(-x*x/(wd*wd))*smoothstep(0.,.08,y)*smoothstep(1.1,.25,y)*smoothstep(.22,.75,F(vec2(x*16.,y*4.6-t*.42)+F(vec2(x*9.,y*3.-t*.3))));
  c=mix(c,mix(vec3(.62,.34,.27),vec3(.40,.25,.31),min(y*2.,1.)),sm*.5);}
 c+=(h(v*R+fract(t)*91.)-.5)*.022;
 gl_FragColor=vec4(c,1.);}`;
function init(){
 gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;
 const p=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS.replace(/\bgl=exp/,'lg=exp').replace(/gl\*/g,'lg*')]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return false}gl.attachShader(p,o)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U=n=>gl.getUniformLocation(p,n);U={R:U('R'),m:U('m'),t:U('t'),P:U('P'),M:U('M')};return true}
const tex=(i,im)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,x]of[['TEXTURE_WRAP_S','CLAMP_TO_EDGE'],['TEXTURE_WRAP_T','CLAMP_TO_EDGE'],['TEXTURE_MIN_FILTER','LINEAR'],['TEXTURE_MAG_FILTER','LINEAR']])gl.texParameteri(gl.TEXTURE_2D,gl[k],gl[x]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im)};
const size=()=>{const r=box.getBoundingClientRect();if(!r.width||!r.height)return;const d=Math.min(1600,r.width*Math.min(devicePixelRatio||1,2))/r.width*scale;cv.width=Math.max(1,r.width*d|0);cv.height=Math.max(1,r.height*d|0);gl.viewport(0,0,cv.width,cv.height)};
function frame(now){raf=requestAnimationFrame(frame);const dt=now-last;if(dt<31)return;
 // Weak graphics card: lower the resolution rather than stutter
 if(last&&dt<400){slow=dt>55?slow+1:Math.max(0,slow-1);if(slow>25&&scale>.4){scale*=.75;slow=0;size()}}
 last=now;sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.m,sx,sy);gl.uniform1f(U.t,(now-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3);cv.style.opacity=1}
function sync(){const run=on&&seen&&!document.hidden&&U;cancelAnimationFrame(raf);raf=0;last=0;if(run)raf=requestAnimationFrame(frame);
 document.documentElement.classList.toggle('still',!on);btn.textContent=on?'Toqtatıw':'Qozǵaw';btn.setAttribute('aria-label',on?'Háreketti toqtatıw':'Háreketti qosıw')}
btn.onclick=()=>{on=!on;try{localStorage.setItem('plan2027-motion',on?'1':'0')}catch{}sync()};
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
document.addEventListener('visibilitychange',sync);
const vis=new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()});vis.observe(box);
sync();
(async()=>{try{const m=new Image;m.src=SCENE.mask;await Promise.all([still.decode(),m.decode()]);if(!init())return;tex(0,still);tex(1,m);gl.uniform1i(U.P,0);gl.uniform1i(U.M,1);
 cv.addEventListener('webglcontextlost',()=>{U=null;cv.style.opacity=0;sync()});const fit=new ResizeObserver(size);fit.observe(box);size();sync()}catch(e){console.warn(e)}})();
}
