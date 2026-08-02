'use client';

import { useEffect, useRef } from 'react';

export function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Sync the WebGL drawing-buffer size with the CSS-driven layout size.
    function syncSize() {
      if (!canvas) return;
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;
    
    // cast to WebGLRenderingContext to make TS happy
    const webgl = gl as WebGLRenderingContext;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;
    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec2 uv = v_texCoord;
    vec2 mouse = u_mouse / u_resolution;
    
    // Create a dark, moody gradient base
    vec3 color1 = vec3(0.039, 0.039, 0.039); // Near Black
    vec3 color2 = vec3(0.01, 0.02, 0.05); // Deep Midnight Blue
    
    // Dynamic light based on mouse and time
    float dist = distance(uv, mouse);
    float glow = 0.05 / (dist + 0.5);
    
    // Electric blue accent flow
    float flow = sin(uv.x * 3.0 + u_time * 0.5) * 0.5 + 0.5;
    vec3 accent = vec3(0.0, 0.4, 1.0) * glow * flow;
    
    vec3 finalColor = mix(color1, color2, uv.y) + accent;
    
    // Add subtle noise texture
    float n = (noise(uv * u_time) - 0.5) * 0.02;
    finalColor += n;
    
    gl_FragColor = vec4(finalColor, 1.0);
}`;
    function cs(type: number, src: string) {
      const s = webgl.createShader(type)!;
      webgl.shaderSource(s, src);
      webgl.compileShader(s);
      return s;
    }
    const prog = webgl.createProgram()!;
    webgl.attachShader(prog, cs(webgl.VERTEX_SHADER, vs));
    webgl.attachShader(prog, cs(webgl.FRAGMENT_SHADER, fs));
    webgl.linkProgram(prog);
    webgl.useProgram(prog);
    const buf = webgl.createBuffer();
    webgl.bindBuffer(webgl.ARRAY_BUFFER, buf);
    webgl.bufferData(webgl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), webgl.STATIC_DRAW);
    const pos = webgl.getAttribLocation(prog, 'a_position');
    webgl.enableVertexAttribArray(pos);
    webgl.vertexAttribPointer(pos, 2, webgl.FLOAT, false, 0, 0);
    const uTime = webgl.getUniformLocation(prog, 'u_time');
    const uRes = webgl.getUniformLocation(prog, 'u_resolution');
    const uMouse = webgl.getUniformLocation(prog, 'u_mouse');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;

    function render(t: number) {
      if (!canvas) return;
      if (typeof ResizeObserver === 'undefined') syncSize();
      webgl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) webgl.uniform1f(uTime, t * 0.001);
      if (uRes) webgl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) webgl.uniform2f(uMouse, mouse.x, mouse.y);
      webgl.drawArrays(webgl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }
    render(0);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
