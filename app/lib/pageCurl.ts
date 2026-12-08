// Draws one page wrapping around an invisible cylinder, like a sheet of paper
// being turned. progress: 0 = lying flat, 1 = turned completely away.

const GRID_X = 80;
const GRID_Y = 40;

// Shared by both shaders: where the cylinder sits for a given progress.
const vertex = `
attribute vec2 point;
uniform vec2 size;
uniform vec2 normal;
uniform float fold;
uniform float radius;
uniform float curl;
varying vec2 uv;
varying vec2 pos;
varying float facing;
varying float lifted;
const float PI = 3.14159265;

void main() {
  uv = point;
  vec2 p = point * size;
  pos = p;
  float s = dot(p, normal) - fold;
  float z = 0.0;
  facing = 1.0;
  lifted = max(s - PI * radius, 0.0);
  if (curl > 0.5 && s > 0.0) {
    if (s < PI * radius) {
      float a = s / radius;
      p -= normal * (s - radius * sin(a));
      z = radius * (1.0 - cos(a));
      facing = cos(a);
    } else {
      p -= normal * (2.0 * s - PI * radius);
      z = 2.0 * radius;
      facing = -1.0;
    }
  }
  gl_Position = vec4(p.x / size.x * 2.0 - 1.0, 1.0 - p.y / size.y * 2.0, -z / (4.0 * radius), 1.0);
}`;

const fragment = `
precision highp float;
uniform sampler2D page;
uniform vec2 normal;
uniform float fold;
uniform float radius;
uniform float curl;
varying vec2 uv;
varying vec2 pos;
varying float facing;
varying float lifted;

void main() {
  if (curl < 0.5) {
    // Soft shadow that the lifted paper casts on the page underneath.
    float d = dot(pos, normal) - fold;
    float alpha = 0.24 * exp(-max(d - radius, 0.0) / (radius * 1.4));
    gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
    return;
  }
  vec3 ink = texture2D(page, uv).rgb;
  if (facing >= 0.0) {
    gl_FragColor = vec4(ink * (0.72 + 0.28 * facing), 1.0);
  } else {
    // Back of the sheet: off-white, with the print faintly showing through.
    vec3 paper = mix(vec3(0.97, 0.965, 0.95), ink, 0.09);
    float bend = -facing;
    float shine = 0.06 * exp(-pow((bend - 0.65) * 5.0, 2.0));
    // The flap sags a little away from the fold and darkens at its cut edges.
    float sag = 0.07 * smoothstep(0.0, 0.5, lifted);
    float edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float rim = 0.09 * exp(-edge * 90.0);
    gl_FragColor = vec4(paper * (0.8 + 0.18 * bend - sag - rim) + shine, 1.0);
  }
}`;

export type Curl = {
  draw: (page: HTMLCanvasElement, progress: number, tilt: number) => void;
  clear: () => void;
};

export function createCurl(canvas: HTMLCanvasElement): Curl | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const points: number[] = [];
  for (let y = 0; y < GRID_Y; y++) {
    for (let x = 0; x < GRID_X; x++) {
      const [l, r, t, b] = [x / GRID_X, (x + 1) / GRID_X, y / GRID_Y, (y + 1) / GRID_Y];
      points.push(l, t, r, t, l, b, l, b, r, t, r, b);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [key, value] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  }

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    size: uniform("size"),
    normal: uniform("normal"),
    fold: uniform("fold"),
    radius: uniform("radius"),
    curl: uniform("curl"),
  };
  let uploaded: HTMLCanvasElement | null = null;

  const clear = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  };

  return {
    clear,
    draw(page, progress, tilt) {
      if (canvas.width !== page.width || canvas.height !== page.height) {
        canvas.width = page.width;
        canvas.height = page.height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uploaded !== page) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, page);
        uploaded = page;
      }

      const width = 1;
      const height = page.height / page.width;
      const radius = 0.11;
      // The fold leans while the corner is first lifted, then straightens.
      const angle = tilt * (1 - progress);
      const normal = [Math.cos(angle), Math.sin(angle)];
      const corners = [0, width * normal[0], height * normal[1], width * normal[0] + height * normal[1]];
      const start = Math.max(...corners);
      const end = Math.min(...corners) - radius * 1.5;
      const fold = start + (end - start) * progress;

      gl.uniform2f(uniforms.size, width, height);
      gl.uniform2f(uniforms.normal, normal[0], normal[1]);
      gl.uniform1f(uniforms.fold, fold);
      gl.uniform1f(uniforms.radius, radius);
      clear();

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(uniforms.curl, 0);
      if (progress > 0 && progress < 1) gl.drawArrays(gl.TRIANGLES, 0, points.length / 2);

      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.uniform1f(uniforms.curl, 1);
      gl.drawArrays(gl.TRIANGLES, 0, points.length / 2);
    },
  };
}
