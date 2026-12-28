// A small displacement pass over the existing photograph. The original image
// remains underneath for first paint, unsupported devices and context loss.
export function portraitWave(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  const sources = [
    [
      gl.VERTEX_SHADER,
      `
  attribute vec2 point;
  varying vec2 uv;
  void main(){uv=vec2(point.x,-point.y)*.5+.5; gl_Position=vec4(point,0.,1.);}`,
    ],
    [
      gl.FRAGMENT_SHADER,
      `
  precision mediump float;
  varying vec2 uv;
  uniform sampler2D photo;
  uniform vec4 flow;
  uniform vec4 view;
  void main(){
    vec2 d=(uv-flow.xy)*vec2(view.x,1.);
    float radius=length(d);
    float envelope=1.-smoothstep(.0,.37,radius);
    float wave=sin(radius*52.-view.y)*envelope*view.z;
    vec2 delta=d/(radius+.025)*wave*.019-flow.zw*envelope*.032;
    delta.y+=view.w*.024*sin(uv.y*8.+uv.x*2.);
    vec2 crop=min(vec2(1.),vec2(view.x/1.333333,1.333333/view.x));
    vec2 st=vec2(.75,.45)+(uv+delta-vec2(.75,.45))*crop;
    vec3 c=texture2D(photo,st).rgb;
    gl_FragColor=vec4(c+wave*.022,1.);
  }`,
    ],
  ] as const;
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const mesh = gl.createBuffer(),
    texture = gl.createTexture();
  function dispose() {
    gl?.deleteBuffer(mesh);
    gl?.deleteTexture(texture);
    gl?.deleteProgram(program);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const point = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  } catch {
    dispose();
    return;
  }
  if (gl.getError() !== gl.NO_ERROR) {
    dispose();
    return;
  }
  const flow = gl.getUniformLocation(program, "flow"),
    view = gl.getUniformLocation(program, "view");
  return {
    dispose,
    draw(
      x: number,
      y: number,
      dx: number,
      dy: number,
      phase: number,
      strength: number,
      scroll: number,
    ) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform4f(flow, x, y, dx, dy);
      gl.uniform4f(view, canvas.width / canvas.height, phase, strength, scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
