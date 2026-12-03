"use client";

import { useEffect, useRef } from "react";
import { useStill } from "./still";

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 u;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.35);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){vec2 q=vec2(n(p*1.3+t*.22),n(p*1.3+7.-t*.18));
 return sin((n(p*1.1+q*1.7+t*.1)*2.+q.x)*5.5)*.5+.5;}
void main(){
 vec2 p=(gl_FragCoord.xy*2.-u)/u.y;
 float r=length(p);vec2 d=p/max(r,.001);
 float R=.8+.16*(n(d*1.4+t*.35+4.)-.5)+.05*sin(d.x*5.+t);
 float a=1.-smoothstep(R-.012,R+.004,r);
 if(a<=0.){gl_FragColor=vec4(0.);return;}
 float e=.02,c=H(p);
 vec2 g=vec2(H(p+vec2(e,0))-c,H(p+vec2(0,e))-c)/e;
 float z=sqrt(max(0.,1.-r*r/(R*R)));
 vec3 N=normalize(vec3(p/R-g*.3,z+.25));
 float l=max(0.,dot(N,normalize(vec3(-.5,.8,.7))));
 float s=pow(max(0.,dot(N,normalize(vec3(-.35,.6,1.)))),26.);
 vec3 k=mix(vec3(.62,.32,0.),vec3(1.,.776,.102),smoothstep(0.,.62,l));
 k=mix(k,vec3(1.,.93,.66),smoothstep(.65,1.,l)*.6)+s*.55;
 gl_FragColor=vec4(min(k,1.)*a,a);
}`;

/** Liquid yellow ball behind the glass class card. A plain circle if WebGL is missing. */
export function Blob({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useStill();

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { premultipliedAlpha: true, antialias: false });
    if (!cv || !gl) return;
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const size = Math.max(64, Math.min(560, Math.round(cv.clientWidth * Math.min(devicePixelRatio, 1.5))));
    cv.width = cv.height = size;
    gl.viewport(0, 0, size, size);
    gl.uniform2f(gl.getUniformLocation(pr, "u"), size, size);
    const ut = gl.getUniformLocation(pr, "t");
    const draw = (ms: number) => {
      gl.uniform1f(ut, 10 + ((ms / 1000) % 600));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    cv.style.background = "none";
    // Drawn on every visible frame; a single frame when animation is off.
    let id = 0;
    const loop = (ms: number) => {
      draw(ms);
      if (!still) id = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) id = requestAnimationFrame(loop);
    });
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
  }, [still]);

  return <canvas ref={ref} aria-hidden="true" className={`rounded-full bg-sun ${className}`} />;
}
