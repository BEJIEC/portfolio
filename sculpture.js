// A closed tubular trefoil, lit and shaded in view space. No external WebGL dependencies.
(()=>{
 const canvas=document.querySelector('#knot'), pause=document.querySelector('#motion');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!canvas||motion.matches||navigator.connection?.saveData) return;
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)return;
 const program=gl.createProgram();
 function attach(type,src){
   const shader=gl.createShader(type);
   gl.shaderSource(shader,src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return false;
   gl.attachShader(program,shader);gl.deleteShader(shader);return true;
 }
 if(!attach(gl.VERTEX_SHADER,`
   attribute vec3 center,normal,tangent;
   attribute float along;
   uniform vec3 turn;
   varying vec3 n,t;
   varying float stripe,z;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   vec3 spin(vec3 v){v.yz=rot(turn.x)*v.yz;v.xz=rot(turn.y)*v.xz;v.xy=rot(turn.z)*v.xy;return v;}
   void main(){
     n=spin(normal);t=spin(tangent);
     vec3 p=spin(center)+n*(.756+.045*cos(along));
     z=p.z;stripe=along;
     gl_Position=vec4(p.x*.205, (p.y-.02)*.243,-p.z*.13,1.);
   }`))return;
 if(!attach(gl.FRAGMENT_SHADER,`
   precision highp float;
   varying vec3 n,t;
   varying float stripe,z;
   void main(){
     vec3 N=normalize(normalize(n)+normalize(t)*sin(stripe)*.53);
     vec3 L=normalize(vec3(-.52,.82,.6));
     vec3 R=reflect(vec3(0,0,-1),N);
     float x=dot(N,L)*.5+.5;
     float gloss=pow(max(0.,dot(R,normalize(vec3(-.85,.6,.17)))),14.);
     float band=pow(1.-abs(dot(R,normalize(vec3(.25,1.,-.5)))),6.);
     float back=pow(max(0.,dot(R,normalize(vec3(.93,.1,-.2)))),5.);
     vec3 color=mix(vec3(.018,.04,.27),vec3(.122,.245,1.),smoothstep(.10,.84,x));
     color+=vec3(.23,.29,.45)*pow(x,8.);
     color+=vec3(.62,.83,.96)*gloss+vec3(.21,.24,.39)*band+vec3(.48,.52,.82)*back;
     color+=.28*pow(1.-max(0.,n.z),3.);
     color*=.49+.51*smoothstep(-1.42,1.25,z);
     color*=.72+.28*smoothstep(-1.,-.15,cos(stripe));
     gl_FragColor=vec4(color,1.);
   }`))return;
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
 gl.useProgram(program);
 const tau=Math.PI*2,s=Math.sin,c=Math.cos;
 function path(a){return [s(a)+2*s(2*a),c(a)-2*c(2*a),-1.19*s(3*a)]}
 function unit(a){const n=Math.hypot(...a);return a.map(x=>x/n)}
 function cross([x,y,z],[a,b,c]){return [y*c-z*b,z*a-x*c,x*b-y*a]}
 const ribs=156,steps=ribs*6,segments=38;
 const data=[],faces=[];
 for(let i=0;i<=steps;i++){
   const a=i*tau/steps,P=path(a),T=unit([c(a)+4*c(2*a),-s(a)+4*s(2*a),-3.57*c(3*a)]);
   const X=unit(cross(T,[0,0,1])),Y=cross(T,X);
   for(let j=0;j<segments;j++){
     const v=j*tau/segments,N=X.map((x,k)=>x*c(v)+Y[k]*s(v));
     data.push(...P,...N,...T,a*ribs);
     if(i===steps)continue;
     const u=i*segments+j,w=i*segments+(j+1)%segments;
     faces.push(u,w,u+segments,w,w+segments,u+segments)
   }
 }
 const upload=(type,values)=>{gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,values,gl.STATIC_DRAW)};
 upload(gl.ARRAY_BUFFER,new Float32Array(data));upload(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(faces));
 ['center','normal','tangent','along'].forEach((name,i)=>{
   const index=gl.getAttribLocation(program,name);
   gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,i===3?1:3,gl.FLOAT,false,40,12*i)
 });
 gl.enable(gl.DEPTH_TEST);
 const turn=gl.getUniformLocation(program,'turn');
 let playing=true,visible=true,frame=0,last=0,phase=0,x=0,y=0,tx=0,ty=0;
 function draw(){
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3f(turn,.47+.17*s(phase)+y,-.19+.2*s(phase*.77)+x,-.34+.15*s(phase*.6));
   gl.drawElements(gl.TRIANGLES,faces.length,gl.UNSIGNED_SHORT,0)
 }
 function resize(){
   const scale=Math.min(devicePixelRatio,2);
   canvas.width=Math.min(1450,Math.round(canvas.clientWidth*scale));canvas.height=Math.round(canvas.width*.66667);
   gl.viewport(0,0,canvas.width,canvas.height);draw()
 }
 function animate(ms){
   if(!visible||!playing)return;
   if(ms-last>=33){
     phase+=Math.min(60,ms-last)*.00047;last=ms;
     x+=(tx-x)*.09;y+=(ty-y)*.09;draw()
   }
   frame=requestAnimationFrame(animate)
 }
 function run(){
   cancelAnimationFrame(frame);
   if(visible&&playing)frame=requestAnimationFrame(animate)
 }
 canvas.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch')return;
   tx=(e.offsetX/canvas.clientWidth-.5)*.86;ty=(e.offsetY/canvas.clientHeight-.5)*.75
 });
 canvas.addEventListener('pointerleave',()=>tx=ty=0);
 const toggle=()=>{pause.setAttribute('aria-pressed',String(!playing));run()};
 pause.onclick=()=>{playing=!playing;toggle()};
 motion.addEventListener('change',e=>{if(e.matches){playing=false;toggle()}});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(canvas);
 new ResizeObserver(resize).observe(canvas);
 canvas.addEventListener('webglcontextlost',()=>{playing=false;run();canvas.hidden=pause.hidden=true});
 resize();canvas.style.opacity=1;pause.hidden=false;toggle();
})();
