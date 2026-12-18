import { Renderer, Triangle, Program, Mesh, Texture } from 'ogl';
import fragment from './orbit.frag?raw';

const vertex = `
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = position * .5 + .5;
    gl_Position = vec4(position, 0., 1.);
  }
`;

export function createOrbit(canvas: HTMLCanvasElement) {
  const renderer = new Renderer({ canvas, depth: false, antialias: false });
  const { gl } = renderer;
  let seed = 7243;
  const image = new Uint8Array(256*256*4);
  for (let i = 0; i < image.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    image[i] = seed >>> 24;
  }
  const noiseMap = new Texture(gl, {
    image, width: 256, height: 256, wrapS: gl.REPEAT, wrapT: gl.REPEAT,
    minFilter: gl.LINEAR, generateMipmaps: false,
  });
  const uniforms = {
    time: { value: 0 }, turn: { value: 0 },
    roll: { value: 0 }, tilt: { value: 0 },
    noiseMap: { value: noiseMap },
  };
  const geometry = new Triangle(gl);
  const program = new Program(gl, { vertex, fragment, uniforms });
  const scene = new Mesh(gl, { geometry, program });
  return {
    resize(width: number) {
      renderer.setSize(width, Math.round(width / 1.6));
      canvas.style.width = canvas.style.height = '100%';
    },
    draw(time: number, roll: number, tilt: number, turn: number) {
      uniforms.time.value = time;
      uniforms.roll.value = roll;
      uniforms.tilt.value = tilt;
      uniforms.turn.value = turn;
      renderer.render({ scene });
    },
    destroy() {
      geometry.remove();
      program.remove();
      gl.deleteTexture(noiseMap.texture);
    },
  };
}
