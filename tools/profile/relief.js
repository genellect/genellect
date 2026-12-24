// Raking light over a plaster relief. Each sun sample carries its own sub-pixel offset, so edges and shadows are antialiased together.
const D={wide:{W:1600,H:860,T:54,k:1,st:'semi-expanded',l:[{t:'Yuto',s:468,x:64,y:398},{t:'Matsui',s:468,x:64,y:796}]},
 tall:{W:1000,H:620,T:44,k:.74,st:'condensed',l:[{t:'Yuto',s:400,x:42,y:282},{t:'Matsui',s:400,x:42,y:554,fit:916}]}};
async function make(kind,night,w){const d=D[kind],h=Math.round(w*d.H/d.W);await document.fonts.load('700 100px Mona');
 const mk=(r)=>{const c=document.createElement('canvas');c.width=d.W*1.5;c.height=d.H*1.5;const x=c.getContext('2d');x.scale(1.5,1.5);x.fillStyle='#000';x.fillRect(0,0,d.W,d.H);x.filter=`blur(${r*1.5}px)`;x.fillStyle='#fff';x.fontStretch=d.st;x.letterSpacing=kind==='tall'?'-0.03em':'-0.045em';
  let f=1;const m=d.l[1];if(m.fit){x.font=`700 ${m.s}px Mona`;const q=x.measureText(m.t);f=m.fit/(q.actualBoundingBoxRight+q.actualBoundingBoxLeft)}
  for(const l of d.l){x.font=`700 ${l.s*f}px Mona`;x.fillText(l.t,l.x+x.measureText(l.t).actualBoundingBoxLeft,l.y)}window.fitScale=f;return c};
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('webgl2',{preserveDrawingBuffer:true,alpha:false}),p=g.createProgram();
 const FS=`#version 300 es
precision highp float;uniform sampler2D A,B;uniform float t,T,K;uniform vec2 R,Z;uniform bool night;out vec4 o;
float H(vec2 p){return textureLod(A,p/Z,0.).r;}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float pane(vec2 q,float s){vec2 a=abs(q);float e=smoothstep(760.+s,760.-s,a.x)*smoothstep(430.+s,430.-s,a.y);float mx=min(abs(q.x-253.),abs(q.x+253.));return e*smoothstep(13.-s*.6,13.+s,mx)*smoothstep(13.-s*.6,13.+s,abs(q.y+60.));}
void main(){float u=t*2.-1.;float az=night?mix(2.75,.35,t):mix(2.62,.52,t);float el=night?mix(.36,.50,1.-u*u):mix(.34,.60,1.-u*u);
 vec3 L=normalize(vec3(cos(az)*cos(el),-sin(az)*cos(el)*.75,sin(el)));float fade=smoothstep(0.,.16,t)*smoothstep(1.,.84,t);
 vec2 wc=(night?vec2(mix(-100.,1700.,t),Z.y*.5+60.*u):vec2(mix(380.,1220.,t),Z.y*.5+70.*u*u));wc=vec2((wc.x-800.)*K+Z.x*.5,wc.y);
 vec2 f0=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float px=Z.x/R.x;const int S=12;const int N=22;vec3 sum=vec3(0.);float rot=h1(gl_FragCoord.xy)*6.283;
 vec2 pc=f0*px;float gr=noise(pc*.55)*.5+noise(pc*.13)*.35+noise(pc*.021)*.5;float alb=.985+.022*(gr-.65);float Bv=textureLod(B,pc/Z,0.).r,far=textureLod(A,pc/Z,6.).r;
 for(int s=0;s<S;s++){float fs=float(s)+.5;vec2 off=vec2(fract(fs*.7548777),fract(fs*.5698403))-.5;vec2 p=(f0+off)*px;float hm=H(p),hz=hm*T;
  float an=fs*2.39996+rot,rr=sqrt(fs/float(S))*(night?.045:.06);vec3 l=normalize(L+rr*vec3(cos(an),sin(an),0.));float v=1.;
  float st=(T-hz)/l.z/float(N);float j=h1(gl_FragCoord.xy+fs*7.1);
  if(st>.02)for(int i=0;i<N;i++){vec3 q=vec3(p,hz+.6)+l*st*(float(i)+j);if(q.z>T)break;v=min(v,1.-smoothstep(0.,4.,H(q.xy)*T-q.z));if(v<.01)break;}
  vec2 e=vec2(1.2,0.);vec3 n=normalize(vec3(H(p-e.xy)-H(p+e.xy),H(p-e.yx)-H(p+e.yx),7./T));
  vec2 q=(p-hz*L.xy/L.z*.9-wc);q=vec2(q.x/K,q.y);q.x+=q.y*mix(-.42,.42,t);float w=pane(q,night?26.:16.);
  float ao=(1.-.5*max(0.,Bv-hm))*mix(1.,.86,far*(1.-hm));float nl=max(dot(n,L),0.)/.72,sky=.72+.28*n.z-.16*n.y;
  if(!night)sum+=vec3(.50,.565,.66)*sky*ao+vec3(.60,.50,.37)*nl*v*w*fade+vec3(.10,.10,.095)*nl*mix(1.,v,.7);
  else sum+=vec3(.036,.052,.096)*sky*ao*1.2+vec3(1.25,.62,.22)*nl*v*w*fade*(.35+.85*exp(-dot(q,q)/520000.))+vec3(.10,.045,.02)*fade*ao*exp(-dot(q,q)/900000.)+vec3(.024,.032,.055)*nl*v;}
 vec3 c=alb*sum/float(S);c=1.-exp(-c*(night?1.5:2.05));c=pow(c,vec3(night?.80:.92));o=vec4(c,1);}`;
 for(const[ty,s]of[[g.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0,1);}`],[g.FRAGMENT_SHADER,FS]]){const q=g.createShader(ty);g.shaderSource(q,s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(q));g.attachShader(p,q)}g.linkProgram(p);g.useProgram(p);
 [mk(.8),mk(d.T/2)].forEach((c,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE)});
 const U=n=>g.getUniformLocation(p,n);g.uniform1i(U('A'),0);g.uniform1i(U('B'),1);g.uniform1f(U('T'),d.T);g.uniform1f(U('K'),d.k);g.uniform2f(U('R'),w,h);g.uniform2f(U('Z'),d.W,d.H);g.uniform1i(U('night'),night?1:0);g.viewport(0,0,w,h);
 return t=>{g.uniform1f(U('t'),t);g.drawArrays(g.TRIANGLES,0,3);return c}}
