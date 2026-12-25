"use client";

import { useEffect, useRef } from "react";

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

/** A slow, folding surface of black liquid lit by sunset gold and evening blue. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 pointer;

float height(vec2 p){
  vec2 m=p-pointer.xy;
  p+=m*.35*pointer.z*exp(-dot(m,m)*5.);
  p=mat2(.88,-.47,.47,.88)*p*vec2(.8,1.15);
  float t=time*.07;
  for(int i=1;i<5;i++){
    float k=float(i);
    p.x+=.62/k*sin(k*1.55*p.y+t*1.3+k*1.7);
    p.y+=.55/k*cos(k*1.35*p.x-t+k*2.3);
  }
  return .5*sin(1.7*p.x+.6*p.y)+.32*sin(2.1*p.y-p.x+1.);
}

float softbox(vec3 r,vec3 d,vec2 s,float e){
  vec3 x=normalize(cross(vec3(0.,1.,0.),d)),y=cross(d,x);
  float t=dot(r,d);
  if(t<=0.)return 0.;
  vec2 q=abs(vec2(dot(r,x),dot(r,y))/t)-s;
  return smoothstep(e,-e,max(q.x,q.y));
}

void main(){
  vec2 p=(2.*gl_FragCoord.xy-size)/clamp(size.x,size.y*.68,size.y*1.5);
  float e=.004,h=height(p);
  vec3 n=normalize(vec3(h-height(p+vec2(e,0.)),h-height(p+vec2(0.,e)),e*2.1));
  vec3 v=normalize(vec3(-p*.16,1.));
  vec3 r=reflect(-v,n);
  float f=.05+.95*pow(1.-max(dot(n,v),0.),4.);
  vec3 c=mix(vec3(.02,.03,.09),vec3(.07,.13,.36),smoothstep(-.4,1.,r.y));
  c+=vec3(1.,.54,.17)*13.*softbox(r,normalize(vec3(.72,.5,.5)),vec2(.42,.2),.09);
  c+=vec3(.30,.50,1.)*3.6*softbox(r,normalize(vec3(-.95,.35,.3)),vec2(.07,.9),.07);
  c+=vec3(1.,.64,.27)*8.*softbox(r,normalize(vec3(.25,-.8,.55)),vec2(.9,.035),.045);
  c=c*(f*1.05+.03)+vec3(.0032,.0045,.013);
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/180.;
  gl_FragColor=vec4(c,1.);
}`;

export function BitumenSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    // Without a working shader the section simply stays black.
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uSize = gl.getUniformLocation(program, "size");
    const uTime = gl.getUniformLocation(program, "time");
    const uPointer = gl.getUniformLocation(program, "pointer");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, force: 0, target: 0 };
    let frame = 0;
    let visible = true;
    let time = 14;
    let last = 0;

    const draw = () => {
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform3f(uPointer, pointer.x, pointer.y, pointer.force);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      pointer.force += (pointer.target - pointer.force) * 0.03;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw();
      else if (visible) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      const unit = Math.min(Math.max(box.width, box.height * 0.68), box.height * 1.5);
      pointer.tx = (2 * (event.clientX - box.left) - box.width) / unit;
      pointer.ty = (box.height - 2 * (event.clientY - box.top)) / unit;
      pointer.target = 1;
    };

    const resizing = new ResizeObserver(resize);
    const seeing = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resizing.observe(canvas);
    seeing.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    still.addEventListener("change", update);
    canvas.style.opacity = "1";

    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      seeing.disconnect();
      window.removeEventListener("pointermove", move);
      still.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000"
    />
  );
}
