// Project a closed (2,3) torus knot into an RGBA buffer. The same renderer
// produces the first frame and the visitor's rotated views.
const TAU = 2 * Math.PI;
const rings = 864;
const sides = 32;
const vertices = rings * sides;
type Vec = [number, number, number];
const unit = (x: number, y: number, z: number): Vec => {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
};

function center(t: number): Vec {
  const radius = 1.58 + 0.91 * Math.cos(3 * t);
  return [
    radius * Math.cos(2 * t),
    radius * Math.sin(2 * t),
    1.14 * Math.sin(3 * t),
  ];
}

function buildMesh() {
  const positions = new Float32Array(vertices * 3);
  const normals = new Float32Array(vertices * 3);
  const occlusion = new Float32Array(vertices);
  const triangles = new Uint16Array(vertices * 6);
  const samples = Array.from({ length: 60 }, (_, i) => center((TAU * i) / 60));
  for (let i = 0; i < rings; i++) {
    const t = (TAU * i) / rings;
    const [cx, cy, cz] = center(t);
    const next = center(t + 0.0001);
    const tangent = unit(next[0] - cx, next[1] - cy, next[2] - cz);
    const [tx, ty, tz] = tangent;
    const [ax, ay] = unit(-ty, tx, 0);
    const bx = -tz * ay,
      by = tz * ax,
      bz = tx * ay - ty * ax;
    const ridge = 96 * t;
    const radius = 0.49 + 0.034 * Math.cos(ridge);
    const slope =
      (-0.034 * 96 * Math.sin(ridge)) /
      (Math.hypot(next[0] - cx, next[1] - cy, next[2] - cz) / 0.0001);
    for (let j = 0; j < sides; j++) {
      const c = Math.cos((j * TAU) / sides),
        s = Math.sin((j * TAU) / sides);
      const nx = ax * c + bx * s,
        ny = ay * c + by * s,
        nz = bz * s;
      const idx = i * sides + j;
      const pos: Vec = [cx + radius * nx, cy + radius * ny, cz + radius * nz];
      positions.set(pos, idx * 3);
      normals.set(
        unit(nx - tx * slope, ny - ty * slope, nz - tz * slope),
        idx * 3,
      );
      let shadow = 0;
      for (let k = 0; k < samples.length; k++) {
        const separation = Math.abs(i / rings - k / samples.length);
        if (separation < 0.08 || separation > 0.92) continue;
        const dx = samples[k][0] - pos[0],
          dy = samples[k][1] - pos[1],
          dz = samples[k][2] - pos[2];
        const d2 = dx * dx + dy * dy + dz * dz;
        shadow += Math.max(0, dx * nx + dy * ny + dz * nz) / (d2 * d2 + 0.04);
      }
      occlusion[idx] = 1 / (1 + 0.12 * shadow);
      const row = ((i + 1) % rings) * sides,
        side = (j + 1) % sides;
      triangles.set(
        [idx, row + j, row + side, idx, row + side, i * sides + side],
        idx * 6,
      );
    }
  }
  return { positions, normals, occlusion, triangles };
}

let mesh: ReturnType<typeof buildMesh> | undefined;
export function createKnotRenderer(width: number, height: number) {
  const { positions, normals, occlusion, triangles } = (mesh ??= buildMesh());
  const x = new Float32Array(vertices),
    y = new Float32Array(vertices);
  const z = new Float32Array(vertices),
    light = new Float32Array(vertices);
  const depth = new Float32Array(width * height);
  const rgba = new Uint8ClampedArray(width * height * 4);
  const scale = Math.min(width / 6.3, height / 5.95);
  return (yaw: number, pitch: number) => {
    depth.fill(-Infinity);
    rgba.fill(0);
    const a = Math.cos(yaw),
      b = Math.sin(yaw),
      c = Math.cos(pitch),
      s = Math.sin(pitch);
    for (let i = 0; i < vertices; i++) {
      const j = i * 3;
      const pz = -b * positions[j] + a * positions[j + 2];
      const px = a * positions[j] + b * positions[j + 2],
        py = c * positions[j + 1] - s * pz;
      x[i] = width / 2 + scale * (px * 0.96 - py * 0.28);
      y[i] = height / 2 - scale * (px * 0.28 + py * 0.96);
      z[i] = s * positions[j + 1] + c * pz;
      const nz = -b * normals[j] + a * normals[j + 2];
      const normalX = a * normals[j] + b * normals[j + 2],
        normalY = c * normals[j + 1] - s * nz;
      const normalZ = s * normals[j + 1] + c * nz;
      const diffuse = Math.max(
        0,
        -0.53 * normalX + 0.65 * normalY + 0.54 * normalZ,
      );
      const gloss = Math.pow(
        Math.max(0, -0.29 * normalX + 0.39 * normalY + 0.87 * normalZ),
        18,
      );
      light[i] = (0.23 + 0.86 * diffuse + 0.22 * gloss) * occlusion[i];
    }
    for (let t = 0; t < triangles.length; t += 3) {
      const i = triangles[t],
        j = triangles[t + 1],
        k = triangles[t + 2];
      const ax = x[i],
        ay = y[i],
        ux = x[j] - ax,
        uy = y[j] - ay,
        vx = x[k] - ax,
        vy = y[k] - ay;
      const det = ux * vy - uy * vx;
      if (det <= 0.001) continue;
      const left = Math.max(0, Math.ceil(Math.min(ax, x[j], x[k]))),
        right = Math.min(width - 1, Math.floor(Math.max(ax, x[j], x[k])));
      const top = Math.max(0, Math.ceil(Math.min(ay, y[j], y[k]))),
        bottom = Math.min(height - 1, Math.floor(Math.max(ay, y[j], y[k])));
      for (let py = top; py <= bottom; py++) {
        for (let px = left; px <= right; px++) {
          const u = ((px - ax) * vy - (py - ay) * vx) / det,
            v = (ux * (py - ay) - uy * (px - ax)) / det;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const offset = py * width + px,
            d = z[i] + u * (z[j] - z[i]) + v * (z[k] - z[i]);
          if (d <= depth[offset]) continue;
          depth[offset] = d;
          const l =
            light[i] + u * (light[j] - light[i]) + v * (light[k] - light[i]);
          const n = offset * 4;
          rgba[n] = 42 + 232 * Math.sqrt(l);
          rgba[n + 1] = 12 + 109 * l * l;
          rgba[n + 2] = 4 + 43 * l * l * l;
          rgba[n + 3] = 255;
        }
      }
    }
    return rgba;
  };
}
