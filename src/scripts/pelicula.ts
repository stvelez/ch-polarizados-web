// Hero: rollo de película polarizada que se desenrolla sobre una foto real (WebGL, sin librerías).
// Si WebGL no está disponible devuelve null y queda la versión CSS (foto + tinte fijo).

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform sampler2D foto;
uniform vec2 res;      // px del lienzo
uniform vec4 caja;     // x, y, ancho, alto de la foto en px (origen arriba-izquierda)
uniform float borde;   // posición del rollo en px sobre el eje
uniform float radio;   // radio del rollo en px
uniform float vertical;// 1 = la película sube desde abajo (celular)
uniform float t;
uniform float calor;   // 0..1 intensidad de la reverberación
uniform float px;      // densidad de píxeles

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}

vec3 leer(vec2 q){
  vec2 uv=(q-caja.xy)/caja.zw;
  vec3 c=texture2D(foto,clamp(uv,.002,.998)).rgb;
  // La foto se funde con el negro del sitio donde termina
  float f=vertical>.5 ? 1.-smoothstep(.55,.98,uv.y) : smoothstep(0.,.42,uv.x);
  return mix(vec3(.039),c,f);
}

void main(){
  vec2 q=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  float largo=vertical>.5?q.x:q.y;
  // Distancia al rollo: negativa = ya tiene película
  float d=vertical>.5 ? borde-q.y+(q.x-res.x*.5)*.03 : q.x-borde+(q.y-res.y*.5)*.07;
  vec3 col;

  if(d>radio){
    // Sin película: sol pleno y aire caliente
    vec2 o=vec2(n(vec2(q.x*.012/px,q.y*.03/px+t*1.6))-.5,n(vec2(q.x*.02/px+9.,q.y*.02/px+t*1.3))-.5);
    col=leer(q+o*5.*px*calor);
    col=pow(col,vec3(.9))*vec3(1.1,1.05,.97);
    // Sombra del rollo sobre el vidrio
    col*=1.-.55*exp(-(d-radio)/(radio*1.3));
  } else if(d<-radio){
    // Con película: menos luz, menos resplandor; la película aún asienta junto al rollo
    float mojado=exp((d+radio)/(70.*px));
    vec2 g=vec2(n(q*.02/px),n(q*.02/px+31.))-.5;
    vec3 c=leer(q+g*22.*px*mojado);
    float l=dot(c,vec3(.299,.587,.114));
    c=mix(vec3(l),c,.62);
    col=c*vec3(.35,.365,.39);
  } else {
    // El rollo: cilindro brillante que refleja la calle
    float s=d/radio;
    float z=sqrt(max(0.,1.-s*s));
    vec2 eje=vertical>.5?vec2(0.,-1.):vec2(1.,0.);
    vec3 ref=leer(q+eje*(s*260.+120.)*px);
    float giro=asin(clamp(s,-1.,1.))*1.2+borde*.006/px;
    float veta=n(vec2(giro*26.,largo*.004/px));
    col=vec3(.022,.024,.028)+ref*(.10+.42*pow(1.-z,2.));
    col+=.05*veta*z;
    col+=.75*exp(-pow((s-.34)*9.,2.))*(.55+.45*n(vec2(largo*.006/px,3.)));
    col+=.16*exp(-pow((s+.52)*7.,2.));
    // Filo rojo de marca en la línea de contacto
    col+=vec3(.77,.0,.17)*.9*(1.-smoothstep(-.97,-.86,s));
  }
  gl_FragColor=vec4(col,1.);
}`;

export interface Pelicula {
  /** borde 0..1 sobre el eje de avance; desfase = desplazamiento vertical de la foto en px CSS */
  pintar(borde: number, tiempo: number, calor: number, desfase: number): void;
  medir(): void;
}

export function crearPelicula(lienzo: HTMLCanvasElement, img: HTMLImageElement): Pelicula | null {
  const gl = lienzo.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const compilar = (tipo: number, codigo: string) => {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, codigo);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);

  const u = (nombre: string) => gl.getUniformLocation(prog, nombre);
  const U = {
    res: u('res'), caja: u('caja'), borde: u('borde'), radio: u('radio'),
    vertical: u('vertical'), t: u('t'), calor: u('calor'), px: u('px'),
  };
  let px = 1;
  let vertical = false;
  let caja = [0, 0, 1, 1];

  const medir = () => {
    px = Math.min(devicePixelRatio || 1, 1.5);
    const r = lienzo.getBoundingClientRect();
    lienzo.width = Math.round(r.width * px);
    lienzo.height = Math.round(r.height * px);
    gl.viewport(0, 0, lienzo.width, lienzo.height);
    vertical = r.width < 768;
    // La caja de la foto la define el CSS de la imagen: una sola fuente para ambas versiones.
    // Se replica object-fit: cover con object-position 50% 35%.
    const [w, hh] = [img.offsetWidth, img.offsetHeight];
    const k = Math.max(w / img.naturalWidth, hh / img.naturalHeight);
    const [fw, fh] = [img.naturalWidth * k, img.naturalHeight * k];
    caja = [img.offsetLeft + (w - fw) * 0.5, img.offsetTop + (hh - fh) * 0.35, fw, fh];
  };
  medir();

  return {
    medir,
    pintar(borde, tiempo, calor, desfase) {
      const eje = vertical ? lienzo.height : lienzo.width;
      gl.uniform2f(U.res, lienzo.width, lienzo.height);
      gl.uniform4f(U.caja, caja[0] * px, (caja[1] + desfase) * px, caja[2] * px, caja[3] * px);
      gl.uniform1f(U.borde, (vertical ? 1 - borde : borde) * eje);
      gl.uniform1f(U.radio, (vertical ? 17 : 34) * px);
      gl.uniform1f(U.vertical, vertical ? 1 : 0);
      gl.uniform1f(U.t, tiempo);
      gl.uniform1f(U.calor, calor);
      gl.uniform1f(U.px, px);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
