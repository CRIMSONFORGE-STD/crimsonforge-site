import bedWide from '../assets/leito-forja.webp';
import bedPhone from '../assets/leito-forja-celular.webp';

/**
 * Leito de carvão em brasa, desenhado com WebGL num canvas próprio e copiado para o canvas do topo.
 *
 * A imagem (scripts/gerar-leito.mjs) guarda um leito modelado em 3D em 4 faixas de cinza, de cima
 * para baixo: superfície fria, temperatura de cada ponto, luz recebida das frestas e um número por
 * carvão, para cada um pulsar no seu tempo. O shader soma o calor do momento e pinta a
 * incandescência; por isso o brilho cresce das frestas para as faces.
 */

/** Altura do leito, em unidades (1 unidade = `scale` pixels de tela). */
export const BED_HEIGHT = 136;

/** Altura aproximada do topo do carvão em `x` (unidades, a partir da logo): de onde saem as brasas. */
export const bedTop = (x: number) =>
  36 + (9 + 41 * Math.exp(-((x / 285) ** 2)) + 5 * Math.sin(x * 0.013 + 1)) * 0.914;

export interface BedState {
  /** Centro da logo, em pixels de tela. */
  ox: number;
  scale: number;
  /** Tempo, em segundos. */
  t: number;
  /** Força (0 a 1) e distância percorrida (px) da onda de calor da martelada. */
  flare: number;
  wave: number;
  /** Clarão da martelada, de 0 a 1. */
  flash: number;
}

export interface CoalBed {
  canvas: HTMLCanvasElement;
  ready: () => boolean;
  /** `glow`: só a luz, com a parte escura transparente (para o halo). */
  draw: (width: number, height: number, dpr: number, state: BedState, glow: boolean) => void;
  dispose: () => void;
}

// Trecho coberto por cada imagem, em unidades. Fora dele o leito continua espelhado.
const WIDE = { url: bedWide, from: -1650, to: 700 };
const PHONE = { url: bedPhone, from: -500, to: 500 };

const VERTEX = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }';
const FRAGMENT = `
precision highp float;
uniform sampler2D tex;
uniform float dpr, ox, scale, t, flare, wave, flash, glow, from, span;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float strip(vec2 uv, float k) {
  return texture2D(tex, vec2(uv.x, (k + clamp(uv.y, .012, .988)) / 4.), -.6).r;
}

void main() {
  vec2 p = gl_FragCoord.xy / dpr / scale;
  float x = p.x - ox / scale;
  float m = mod(x - from, span * 2.);
  vec2 uv = vec2((m < span ? m : span * 2. - m) / span, 1. - p.y / ${BED_HEIGHT}.);

  float id = strip(uv, 3.), cover = smoothstep(.12, .24, id);
  if (cover <= 0.) { gl_FragColor = vec4(0.); return; }
  float cold = strip(uv, 0.), temp = strip(uv, 1.), lit = strip(uv, 2.);

  // calor do momento: mais forte sob a logo, com correntes de ar, respiração e a onda da martelada
  float mid = exp(-pow(x / 340., 2.));
  float draft = noise(vec2(x * .009 + t * .05, t * .16)) - .5;
  float puff = noise(vec2(x * .035 - t * .22, p.y * .03 - t * .5)) - .5;
  float front = flare * exp(-pow((abs(x) - wave / scale) / 120., 2.));
  float heat = -.03 + .175 * mid + .26 * draft + .13 * puff + .03 * sin(t * .95)
    + .045 * sin(t * (.6 + id * 1.4) + id * 43.) + .22 * front + .035 * flare * mid;

  // incandescência: vermelho escuro, laranja e amarelo conforme a temperatura
  float T = clamp(temp * .9 + heat - .1, 0., 1.);
  float L = pow(T, 2.7) * 3.1;
  vec3 col = vec3(L, L * (.045 + .56 * T * T), L * (.008 + .2 * pow(T, 5.)));
  float base = smoothstep(4., 40., p.y);

  if (glow > .5) {
    col = (1. - exp(-col * 1.35)) * base * cover;
    col *= col;
    gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
    return;
  }
  col += lit * clamp(.07 + heat, 0., 1.) * vec3(.85, .2, .045);
  col += cold * (vec3(.27, .225, .235) + flash * vec3(.75, .42, .2) * mid);
  col = 1. - exp(-col * 1.35);
  col = mix(vec3(18., 8., 11.) / 255., col, base);  // a base some na cor de fundo da página (--bg)
  gl_FragColor = vec4(col * cover, cover);
}`;

const UNIFORMS = ['dpr', 'ox', 'scale', 't', 'flare', 'wave', 'flash', 'glow', 'from', 'span'] as const;
type Uniform = (typeof UNIFORMS)[number];

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/**
 * Cria o leito e chama `onReady` quando a imagem estiver pronta.
 * Devolve `null` sem WebGL acelerado: o topo segue só com as brasas e o clarão.
 */
export function createCoalBed(onReady: () => void): CoalBed | null {
  const canvas = document.createElement('canvas');
  // sem placa de vídeo o WebGL roda no processador e travaria a página: melhor ficar sem o leito
  const options: WebGLContextAttributes = {
    premultipliedAlpha: true,
    antialias: false,
    failIfMajorPerformanceCaveat: true,
  };
  const gl2 = canvas.getContext('webgl2', options);
  const gl: WebGLRenderingContext | null = gl2 ?? canvas.getContext('webgl', options);
  if (!gl) return null;

  // Celulares (deitados ou em pé) recebem a imagem menor, só com o trecho em volta da logo
  const source = Math.max(window.screen.width, window.screen.height) < 960 ? PHONE : WIDE;
  const at: Partial<Record<Uniform, WebGLUniformLocation | null>> = {};
  let image: ImageBitmap | null = null;
  let ready = false;
  let disposed = false;

  // Roda na criação e de novo se o navegador descartar e devolver o contexto (comum em celulares)
  const setup = () => {
    if (!image || disposed) return;
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, 'a');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // um triângulo que cobre o canvas inteiro
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (gl2) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    for (const name of UNIFORMS) at[name] = gl.getUniformLocation(program, name);
    gl.uniform1f(at.from ?? null, source.from);
    gl.uniform1f(at.span ?? null, source.to - source.from);
    gl.viewport(0, 0, canvas.width, canvas.height);
    ready = true;
    onReady();
  };

  const onLost = (e: Event) => {
    e.preventDefault();
    ready = false;
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', setup);

  fetch(source.url)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.blob();
    })
    .then((blob) => createImageBitmap(blob, { colorSpaceConversion: 'none' }))
    .then((bitmap) => {
      if (disposed) {
        bitmap.close();
        return;
      }
      image = bitmap;
      setup();
    })
    .catch(() => {
      // sem a imagem, o topo continua com as brasas e o clarão
    });

  return {
    canvas,
    ready: () => ready,
    draw(width, height, dpr, state, glow) {
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform1f(at.dpr ?? null, dpr);
      gl.uniform1f(at.ox ?? null, state.ox);
      gl.uniform1f(at.scale ?? null, state.scale);
      gl.uniform1f(at.t ?? null, state.t);
      gl.uniform1f(at.flare ?? null, state.flare);
      gl.uniform1f(at.wave ?? null, state.wave);
      gl.uniform1f(at.flash ?? null, state.flash);
      gl.uniform1f(at.glow ?? null, glow ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      disposed = true;
      ready = false;
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', setup);
      image?.close();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
