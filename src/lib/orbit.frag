precision highp float;
varying vec2 uv;
uniform sampler2D noiseMap;
uniform float time;
uniform float roll;
uniform float tilt;
uniform float turn;

const float TAU = 6.2831853;


float noise(vec2 p) {
  return texture2D(noiseMap, p / 256.).r;
}

float haze(vec2 p) {
  return noise(p)*.48 + noise(p*2.13)*.27 + noise(p*4.31)*.15 + noise(p*8.7)*.1;
}

float stars(vec2 p, float threshold) {
  vec3 seed = texture2D(noiseMap, (floor(p)+.5) / 256.).rgb;
  float d = length(fract(p) - .25 - seed.xy*.5);
  return smoothstep(threshold,1.,seed.z)*exp(-d*d*220.);
}

// The disk is sampled in orbital coordinates. A faster inner orbit
// stretches the clouds into filaments at the edge of the shadow.
float plasma(float radius, float angle) {
  float a = angle - turn - time * .025 + .045*sin(time*.29 - radius*2.);
  vec2 flow = vec2(a * 8., radius * 4.);
  float w = haze(flow)*.115 + radius;
  vec2 p = vec2(a*16., w*32.);
  float gas = noise(p)*.39 + noise(p*vec2(2.,2.4))*.31 +
              noise(p*vec2(8.,5.))*.2 + noise(p*24.)*.1;
  return pow(gas, 3.6) * 7. + .06;
}

vec3 radiance(float l) {
  return 1. - exp(-l * vec3(1.6, .278, .044) - l*l * vec3(.11, .065, .031));
}

// Project a moving knot of light in the same plane as the disk.
float ember(vec2 p, float phase, float radius) {
  vec3 pos = radius * vec3(cos(phase), -tilt*sin(phase), sqrt(1.-tilt*tilt)*sin(phase));
  vec2 offset = p - pos.xy*9./(9.-pos.z);
  float core = dot(offset, offset);
  float streak = abs(offset.x)*8. + abs(offset.y)*130.;
  return smoothstep(-.15,.3,pos.z) * (2.7*exp(-core*3200.) + exp(-streak) + .42*exp(-core*64.));
}

void main() {
  vec2 screen = (uv - .5) * vec2(6.4, 4.);
  float c = cos(roll), s = sin(roll);
  vec2 p = mat2(c,-s,s,c) * screen;
  float r = length(p);
  float edge = r - 1.;
  float angle = atan(p.x, p.y) / TAU;
  float grain = noise(gl_FragCoord.xy + .5) - .5;

  vec2 sky = screen + .1*screen/(.1+r*r);
  float cloud = haze(sky*3. + 4.);
  vec2 parallax = vec2(turn*1.4, tilt-.165);
  float dust = stars((sky+parallax)*12.,.93) + stars((sky+parallax*.37)*23.,.9)*.7;
  vec3 bg = vec3(.025,.024,.027) + dust*vec3(1.,.87,.76);
  bg += vec3(.24,.075,.028)*cloud*cloud*exp(-abs(edge)*.85);
  bg *= smoothstep(-.02,.012,edge);

  // Light from the far side bends over and under the dark sphere.
  float side = smoothstep(-.58,.54,p.y);
  float width = .066 + side*.35;
  float arc = edge / width;
  float warmth = 1.03 - .7 * p.x / max(.01,r);
  float glow = exp(-abs(edge)*4.4) * (.3 + .57*cloud) * warmth;
  glow *= smoothstep(-.48, .22, edge);
  float ring = 3.8*exp(-abs(edge)*131.) + .88*exp(-abs(edge)*18.);
  float farSide = plasma(arc + 1.,angle) * exp(-max(arc,0.)*1.8);
  farSide *= smoothstep(-.01,.09,arc) * smoothstep(-1.1, .54, p.y)*2.8;

  // Intersect the view ray with the inclined plane of the near disk.
  vec3 normal = vec3(0.,sqrt(1.-tilt*tilt), tilt);
  vec3 eye = vec3(0.,0.,9.);
  vec3 ray = vec3(p,-9.);
  float distanceToDisk = dot(eye,normal) / max(.001,-dot(ray,normal));
  vec3 hit = eye + distanceToDisk*ray;
  float radius = length(hit);
  float azimuth = atan(hit.z,hit.x)/TAU;
  float nearDisk = plasma(radius,azimuth);
  float inner = smoothstep(1.24,1.64,radius);
  float front = smoothstep(-.1,.72,hit.z);
  float disk = inner * front * exp(-max(radius-1.54,0.)*1.12);
  float beam = exp(-abs(p.y+.28)*5.4) * exp(-abs(p.x+1.2)*.65);
  float flare = exp(-abs(p.y+.085)*12.) * smoothstep(.83,1.3,abs(p.x));
  float motes = stars(vec2((azimuth - time*.019 - turn)*102.,radius*15.),.89);
  float grit = smoothstep(.3, .49,grain) * (cloud+.3);
  float intensity = (ring + farSide)*warmth*(1.-min(1.,disk*1.7));
  intensity += disk * (nearDisk*2.9+.13) * (1.-.24*p.x);
  intensity += glow + beam*.61 + flare*.68 + disk*motes*3. + grit*(glow+beam)*.38;
  intensity += ember(p, time*.37 + turn*TAU + 1.27, 1.97);
  intensity += ember(p, time*.21 + turn*TAU + 4.32, 2.65) * .78;
  vec3 rgb = bg + radiance(max(0.,intensity));
  rgb += grain * (.02 + min(1.,intensity)*.105);
  gl_FragColor = vec4(rgb,1.);
}
