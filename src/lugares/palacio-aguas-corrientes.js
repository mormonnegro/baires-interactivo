// El Palacio de Aguas Corrientes (1894; Bateman, Parsons & Bateman, con las fachadas de Nyströmer y Boye), en la manzana
// de la avenida Córdoba, Riobamba, Viamonte y Ayacucho. Sigue en pie, y por fuera cambió muy poco.
// De dónde sale cada cosa:
//   · R. C. Parsons, «Las obras de salubridad de la ciudad de Buenos Aires» (Londres, 1896; dominio público, en
//     Internet Archive, b21779569). Parsons era del estudio que dirigió la obra. Del texto (p. 30, 31, 36 y 37): unos
//     90 metros de lado por dentro, 20 metros hasta arriba del parapeto, las torres de las esquinas y las del medio de
//     cada frente, el tanque de incendio sobre la torre del medio de Córdoba (7,62 × 6,10 × 3,96 m), las 13 cumbreras
//     del techo, de 6,10 metros de luz, y las mansardas de pizarra. De la figura 12 (el corte por el eje), medidas a
//     escala con el parapeto de 20 metros: las cumbreras a unos 23,5 metros, los pináculos del parapeto a 24,5, la
//     cornisa del remate de las torres del medio a 29,5, su crestería a 31,5 y las puntas a 33. De la figura 13: la
//     mansarda del borde, casi vertical, de unos 4,5 metros, y después un paño de poca pendiente.
//   · Jorge Tartarini, «El Palacio de las Aguas Corrientes» (AySA, 2017): la planta cuadrada de 90 metros de fachada y
//     20 de alto, el patio de 18 metros de lado, los 180 pilares cada 6,10 metros, la planta baja de 9,75 metros
//     (p. 93, 109, 112 y 142); el alzado del frente de Córdoba (p. 72-73 y 109) y el de la entrada de Riobamba (p. 124),
//     de donde salen los tres niveles de la fachada, las ventanas, los pilares, las lucarnas, la cúpula y su remate; y
//     que Viamonte y Ayacucho se proyectaron parecidas a Córdoba y a Riobamba (p. 126).
//   · La foto aérea de 1940 del mapa de la Ciudad de Buenos Aires: el techo visto de arriba, con sus naves paralelas a
//     Córdoba, la franja más oscura que las cruza por el medio y el patio.
//   · Vistas aéreas de hoy, solo para entender los volúmenes (el techo se restauró entre 2014 y 2016 como era): que
//     cada nave termina en punta contra los costados, el paño de poca pendiente que les hace de marco, la cruz que
//     forman los tramos vidriados, la chapa clara de las naves y las ventanas del patio.
//   · Wikimedia Commons, «Palacio aguas corrientes ba.jpg» (hacia 1894), «Palacio aguas corrientes antigua 01.jpg»
//     (hacia 1890) y «Palacio aguas corrientes antigua 02.jpg» (hacia 1905), de autor desconocido y de dominio
//     público: las torres de las esquinas, con su techo empinado, la linterna y la crestería.
//   · Wikipedia en español, «Palacio de Aguas Corrientes» (consultada el 2026-11-19): los años, los autores y las coordenadas.
//   · La planta y el lugar: OpenStreetMap (src/edificios.js, clave «aguas») y las cuatro esquinas de hoy.
// Lo que es supuesto: las alturas de las torres de las esquinas (no hay alzado publicado: van a ojo sobre las fotos,
// con la cornisa de 20 metros de referencia); la torre del medio de Viamonte, con el techo recto que muestra el corte
// de Parsons; el pórtico de Ayacucho, igual al de Riobamba; cuántas ventanas hay por tramo; que la franja oscura del
// techo sean los tramos vidriados; y el lugar exacto del patio, que acá va centrado.
// Los colores: no hay celeste entre los del visor, así que los paños del nivel de arriba van con el verde del cobre.
// El jardín sigue la manzana (las cuatro esquinas de hoy), menos la calzada y la vereda de cada calle, que van a ojo;
// sus árboles están puestos parejos, sin fuente. La reja y el parapeto que lo cierran no están hechos.
export const LUGAR = {
  nombre: 'Palacio de Aguas Corrientes',
  clase: 'edificio',
  desde: 1894,
  esquina: ['Avenida Córdoba', 'Riobamba'],
  coordenadas: [-34.60055556, -58.395],
  marcas: ['Palacio de Aguas Corrientes'],
  fuentes: [
    'R. C. Parsons, «Las obras de salubridad de la ciudad de Buenos Aires», Londres, 1896 (dominio público; Internet Archive, b21779569), p. 30-37 y lámina I, figuras 12 y 13: el lado de 90 metros, los 20 metros del parapeto, las torres, las 13 cumbreras de 6,10 metros, la mansarda y, medidas a escala sobre el corte, las alturas del techo y de las torres del medio',
    'Jorge Tartarini, «El Palacio de las Aguas Corrientes», AySA, 2017, p. 72-73, 93, 109, 112-116, 124-127 y 142: el patio de 18 metros, la planta baja de 9,75 metros, los alzados de Córdoba y de Riobamba y la composición de las fachadas',
    'Foto aérea de 1940 del mapa interactivo de la Ciudad de Buenos Aires: el techo visto de arriba',
    'Wikimedia Commons, «Palacio aguas corrientes ba.jpg» (autor desconocido, hacia 1894, dominio público): dos frentes y el techo, desde una azotea',
    'Wikimedia Commons, «Palacio aguas corrientes antigua 01.jpg» (autor desconocido, hacia 1890, dominio público) y «Palacio aguas corrientes antigua 02.jpg» (hacia 1905): las torres de las esquinas',
    'Wikipedia en español, «Palacio de Aguas Corrientes» (consultada el 2026-11-19): los años, los autores y las coordenadas',
    'OpenStreetMap (src/edificios.js, clave «aguas»): la planta, y las cuatro esquinas de hoy (tools/esquina.mjs)',
  ],
  solar: 'Despejar desde 1894 el jardín que rodea al edificio, de esquinas [11982,6532], [11968,6702], [11811,6708], [11817,6536] (píxeles del plano): hoy el generador pone casas y árboles ahí, sobre todo en la esquina de Córdoba y Ayacucho.',
  supuestos: [
    'las alturas de las torres de las esquinas, a ojo sobre las fotos',
    'la torre del medio de Viamonte, con el techo recto del corte de Parsons',
    'el pórtico de Ayacucho, igual al de Riobamba',
    'cuántas ventanas hay en cada tramo',
    'que la franja oscura del techo sean los tramos vidriados',
    'el lugar exacto del patio, que va centrado',
    'el edificio va corrido 3,8 metros hacia Ayacucho respecto de la planta de OpenStreetMap, para que quede centrado entre las dos calles',
    'cuánto ocupan la calzada y la vereda de cada calle alrededor del jardín, a ojo, y los árboles del jardín, puestos parejos',
  ],
};

export default function (c) {
  const { THREE, PIEDRA, PIZARRA, TINTA, PINTADO, PINTA, CREMA, LADRILLO } = c;
  // El lugar y el rumbo son los de la planta de OpenStreetMap (src/edificios.js), corrida CORRE metros hacia Ayacucho: así
  // el edificio queda centrado entre los ejes de Ayacucho y de Riobamba, como se lo ve hoy desde arriba.
  const e = c.EDIFICIOS.aguas, CORRE = 3.8, metro = 0.675;
  const T = c.lugar(e.x + (e.uy * CORRE) / metro, e.y - (e.ux * CORRE) / metro, e.ux, e.uy); // (x hacia el norte: el frente de Córdoba es +x; z hacia el río: Riobamba es +z)
  c.epoca(c.etapaDe(LUGAR.desde));
  const X = 46.5, Z = 46.5; // medio lado: 90 metros por dentro más los muros
  const B = 9.2, M = 10.2, N = 17.9, H = 20; // la planta baja, la faja, el nivel de arriba y el parapeto
  const PASO = 6.1, NAVES = 13, X0 = (NAVES * PASO) / 2, PATIO = 9.15, YN = H + 0.6, YT = H + 1.6, YC = H + 3.6; // el techo: las naves y el patio
  const caraDe = (s, eje) => (s > 0 ? '+' : '-') + eje;

  // -------------------------------------------------------------------------------------------- piezas sueltas
  const claro = (w, h, d, x, y, z) => T.caja(w, h, d, x, y, z, PIEDRA, { tono: CREMA });
  const rojo = (w, h, d, x, y, z) => T.caja(w, h, d, x, y, z, PIEDRA, { tono: LADRILLO });
  const verde = (w, h, d, x, y, z) => T.caja(w, h, d, x, y, z, PINTADO, { pinta: [PINTA.COBRE, 0.8] });
  const zinc = (w, h, d, x, y, z) => T.caja(w, h, d, x, y, z, PIZARRA);
  /** un cuerpo con los tres niveles de la fachada: la planta baja de ladrillo, la faja, el nivel de arriba y el cornisamento */
  const cuerpo = (x0, x1, z0, z1, arriba = verde) => {
    const w = x1 - x0, d = z1 - z0, x = (x0 + x1) / 2, z = (z0 + z1) / 2;
    rojo(w, B, d, x, 0, z); claro(w + 0.5, M - B, d + 0.5, x, B, z); arriba(w, N - M, d, x, M, z); claro(w + 0.6, H - N, d + 0.6, x, N, z);
  };
  /** un vano sobre la cara `cara`, a `t` a lo largo de la pared y con la pared en `fijo` */
  const vano = (w, h, t, y, fijo, cara, arco = true) => (cara.endsWith('z') ? T.vano(w, h, t, y, fijo, cara, arco) : T.vano(w, h, fijo, y, t, cara, arco));
  /** una caja puesta sobre una pared: `l` a lo largo, `f` de fondo, centrada en `t` y `fijo` */
  const sobre = (pieza, l, h, f, t, y, fijo, cara) => (cara.endsWith('z') ? pieza(l, h, f, t, y, fijo) : pieza(f, h, l, fijo, y, t));
  /** un tramo de fachada entre dos torres, de a hasta b: los pilares, las ventanas de los dos niveles y las lucarnas */
  const tramo = (a, b, fijo, cara, n = 5) => {
    const s = cara.startsWith('+') ? 1 : -1, paso = (b - a) / n, f = fijo + s * 0.07;
    for (let i = 0; i <= n; i++) { // los pilares, con su pináculo sobre el parapeto
      const t = a + i * paso;
      sobre(rojo, 1.2, B, 0.8, t, 0, fijo, cara); sobre(claro, 1.1, H - B, 0.7, t, B, fijo, cara); sobre(claro, 0.8, 1.7, 0.8, t, H, fijo, cara);
    }
    for (let i = 0; i < n; i++) {
      const t = a + (i + 0.5) * paso;
      vano(2.3, 5.6, t, 1.9, f, cara); // la ventana grande de la planta baja
      if (i % 2) { vano(1.7, 1.7, t, M + 3, f, cara); sobre(claro, 2.6, 3, 1.2, t, H, fijo - s * 0.2, cara); vano(1.2, 1.2, t, H + 1.2, fijo + s * 0.47, cara); } // un óculo y, arriba, su lucarna
      else vano(1.3, 4.4, t, M + 1.5, f, cara); // o una ventana angosta
    }
  };
  /** la linterna que remata una torre: el cuerpo de zinc con sus ventanas, la cornisa que vuela, la crestería y las puntas */
  const linterna = (x, y, z, w, d, alto) => {
    zinc(w, alto, d, x, y, z);
    const nx = Math.max(2, Math.round(w / 1.3)), nz = Math.max(2, Math.round(d / 1.3));
    for (const s of [-1, 1]) { T.fila(nz, z - d / 2 + 0.3, z + d / 2 - 0.3, 0.6, alto * 0.6, y + 0.4, x + s * (w / 2 + 0.06), caraDe(s, 'x'), false); T.fila(nx, x - w / 2 + 0.3, x + w / 2 - 0.3, 0.6, alto * 0.6, y + 0.4, z + s * (d / 2 + 0.06), caraDe(s, 'z'), false); }
    zinc(w + 1.3, 0.4, d + 1.3, x, y + alto, z);
    const yc = y + alto + 0.4, cw = w + 0.5, cd = d + 0.5;
    for (const s of [-1, 1]) { T.caja(cw, 0.7, 0.1, x, yc, z + s * cd / 2, TINTA); T.caja(0.1, 0.7, cd, x + s * cw / 2, yc, z, TINTA); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) T.cilindro(0.08, 2.2, x + sx * cw / 2, yc, z + sz * cd / 2, TINTA, 4);
  };

  // -------------------------------------------------------------------------------- el cuerpo, alrededor del patio
  cuerpo(PATIO, X, -Z, Z); cuerpo(-X, -PATIO, -Z, Z); cuerpo(-PATIO, PATIO, -Z, -PATIO); cuerpo(-PATIO, PATIO, PATIO, Z);
  for (const s of [-1, 1]) { claro(2 * PATIO + 0.6, YT - H, 0.6, 0, H, s * PATIO); claro(0.6, YT - H, 2 * PATIO + 0.6, s * PATIO, H, 0); claro(2 * PATIO, H, 0.3, 0, 0, s * (PATIO - 0.15)); claro(0.3, H, 2 * PATIO, s * (PATIO - 0.15), 0, 0);
    for (const cara of [caraDe(-s, 'z'), caraDe(-s, 'x')]) { T.fila(4, -7.6, 7.6, 1.5, 4.2, M + 2.2, s * (PATIO - 0.37), cara); T.fila(4, -7.6, 7.6, 1.4, 3.6, B - 5, s * (PATIO - 0.37), cara, false); } } // el borde del patio y sus paredes, revocadas

  // ------------------------------------------------------------------------------------------------- el techo
  /** una malla de pizarra (o de lo que diga kind) hecha de caras: cada cara, sus puntos [x, y, z] en ronda; se da vuelta sola si mira hacia abajo */
  const caras = (lista, kind = PIZARRA, o) => {
    const p = [];
    for (const cara of lista) {
      const [A, Bp, C] = cara, ny = (Bp[2] - A[2]) * (C[0] - A[0]) - (Bp[0] - A[0]) * (C[2] - A[2]), q = ny < 0 ? [...cara].reverse() : cara;
      for (let i = 1; i + 1 < q.length; i++) p.push(...q[0], ...q[i], ...q[i + 1]);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); T.put(g, kind, o);
  };
  const CHAPA = { pinta: [PINTA.CHAPA, 0.92] }, VIDRIO = { pinta: [PINTA.ASFALTO, 0.5] }; // (la chapa de las naves y sus tramos vidriados)
  { // la mansarda del borde (figura 13 de Parsons): un paño casi vertical hasta la crestería y, detrás, otro de poca pendiente hasta las cumbreras
    const r0 = X - 0.5, r1 = X - 1.5, r2 = X0, y0 = H - 0.1, y1 = H + 3, y2 = YC, lista = [], chapa = [];
    const esq = (r, y) => [[r, y, -r], [r, y, r], [-r, y, r], [-r, y, -r]], E0 = esq(r0, y0), E1 = esq(r1, y1), E2 = esq(r2, y2);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; lista.push([E0[i], E0[j], E1[j], E1[i]]); chapa.push([E1[i], E1[j], E2[j], E2[i]]); }
    caras(lista); caras(chapa, PINTADO, CHAPA);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; T.caja(Math.abs(E2[j][0] - E2[i][0]) + 0.2, YC - YT, Math.abs(E2[j][2] - E2[i][2]) + 0.2, (E2[i][0] + E2[j][0]) / 2, YT, (E2[i][2] + E2[j][2]) / 2, PIZARRA); } // (por dentro, hasta el arranque de las naves)
    for (const s of [-1, 1]) { T.caja(0.12, 0.55, 2 * r1 - 22, s * r1, y1, 0, TINTA); T.caja(2 * r1 - 22, 0.55, 0.12, 0, y1, s * r1, TINTA); } // la crestería
  }
  /** una nave a dos aguas, de z0 a z1, con la cumbrera a lo largo de z; hacia afuera termina en punta, a tres aguas */
  const nave = (x, z0, z1, punta, o = CHAPA, kind = PINTADO) => {
    const m = PASO / 2, zr = punta ? z1 - Math.sign(z1) * m : z1, a0 = [x - m, YT, z0], b0 = [x + m, YT, z0], a1 = [x - m, YT, z1], b1 = [x + m, YT, z1], c0 = [x, YC, z0], c1 = [x, YC, zr];
    caras([[a0, a1, c1, c0], [b0, b1, c1, c0], ...(punta ? [[a1, b1, c1]] : [])], kind, o);
    T.caja(PASO, 0.05, 0.05, x, YT, z0, kind, o); // (un punto de apoyo: la cara de adentro queda abierta contra la nave de al lado)
  };
  for (let k = 0; k < NAVES; k++) { // las 13 naves de chapa, con la cumbrera de Ayacucho a Riobamba, y los tramos vidriados, en cruz
    const x = -X0 + (k + 0.5) * PASO, patio = Math.abs(x) < PATIO, z0 = patio ? PATIO : PASO / 2;
    const brazo = k === (NAVES - 1) / 2 ? PATIO + 4 * PASO : 0; // (la nave del medio lleva además un tramo vidriado largo a cada lado del patio: con los otros, hacen una cruz)
    for (const s of [-1, 1]) { if (brazo) nave(x, s * z0, s * brazo, false, VIDRIO); nave(x, s * (brazo || z0), s * X0, true); }
    if (!patio) nave(x, -PASO / 2, PASO / 2, false, VIDRIO);
  }
  for (const s of [-1, 1]) { T.caja(2 * PATIO + 0.6, YC - YT, 0.3, 0, YT, s * (PATIO + 0.15), PIZARRA); } // (el testero de las naves que dan al patio)

  // -------------------------------------------------------------------------------- las torres de las esquinas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * (X - 3.4), z = sz * (Z - 3.4), m = 5.2, cx = caraDe(sx, 'x'), cz = caraDe(sz, 'z');
    cuerpo(x - m, x + m, z - m, z + m, claro); claro(2 * m + 1.2, 0.6, 2 * m + 1.2, x, H, z);
    claro(9.6, 3, 9.6, x, YN, z); // el ático, con su par de ventanas hacia cada calle, y los pináculos de las puntas
    for (const [ex, ez] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) claro(1.1, 4.4, 1.1, x + ex * (m - 0.2), YN, z + ez * (m - 0.2));
    for (const k of [-1, 1]) {
      vano(1.2, 2.2, x + k * 1.2, YN + 0.4, z + sz * 4.86, cz); vano(1.2, 2.2, z + k * 1.2, YN + 0.4, x + sx * 4.86, cx);
      vano(1.9, 5.6, x + k * 1.9, 1.9, z + sz * (m + 0.07), cz); vano(1.9, 5.6, z + k * 1.9, 1.9, x + sx * (m + 0.07), cx);
      vano(2, 6.2, x + k * 1.9, M + 1.1, z + sz * (m + 0.07), cz); vano(2, 6.2, z + k * 1.9, M + 1.1, x + sx * (m + 0.07), cx);
    }
    T.mansarda(9.2, 9.2, 5, x, YN + 3, z, 2.3); linterna(x, YN + 8, z, 4.4, 4.4, 2.3);
  }

  // ------------------------------------------------------ las torres del medio, sobre Córdoba y sobre Viamonte
  for (const s of [-1, 1]) {
    const x = s * (X - 3), xf = s * (X + 3), cara = caraDe(s, 'x'), f = xf + s * 0.07;
    cuerpo(x - 6, x + 6, -8.2, 8.2, claro); claro(13.2, 0.6, 17.6, x, H, 0);
    claro(10.8, 3.1, 15.4, x, YN, 0); for (const k of [-1, 1]) claro(1.3, 5, 1.3, xf - s * 0.5, YN, k * 7.7); // el ático y sus pináculos
    for (const k of [-5.3, -4, 0, 4, 5.3]) vano(1.1, 2.2, k, YN + 0.4, x + s * 5.46, cara);
    vano(4, 6.6, 0, M + 0.8, f, cara); for (const k of [-1, 1]) { vano(1.8, 4, k * 5, M + 0.8, f, cara, false); vano(1.4, 1.4, k * 5, M + 5.6, f, cara); vano(1.5, 4.8, k * 5, 2.6, f, cara); }
    if (s > 0) { // Córdoba: la escalinata, la puerta, el frontis del medio y la cúpula de cuatro paños curvos, con el mástil
      claro(3.2, 0.5, 9.5, xf + 1.6, 0, 0); claro(2.2, 0.5, 8.3, xf + 1.1, 0.5, 0); claro(1.2, 0.5, 7.1, xf + 0.6, 1, 0); vano(3.2, 6.2, 0, 1.5, f, cara);
      claro(1.3, 3.6, 4.2, xf - 0.6, YN + 3.1, 0); T.tejado(1.3, 4.2, 1.6, xf - 0.6, YN + 6.7, 0, 'x', PIEDRA, true); vano(1.7, 1.7, 0, YN + 4, xf + 0.12, cara);
      let w = 10.6, d = 15.2, y = YN + 3.1;
      for (const [h, mete] of [[1.9, 0.5], [1.6, 1], [1.2, 1.5]]) { T.mansarda(w, d, h, x, y, 0, mete); w -= 2 * mete; d -= 2 * mete; y += h; }
      linterna(x, y, 0, 4.4, 7.4, 2); T.cilindro(0.12, 7, x, y + 2.4, 0, TINTA, 5);
    } else { // Viamonte: el portón de los carros y el techo recto del corte de Parsons
      vano(4.2, 6.8, 0, 0, f, cara); T.mansarda(10.6, 15.2, 4.7, x, YN + 3.1, 0, 3); linterna(x, YN + 7.8, 0, 4.4, 7.4, 2);
    }
    for (const k of [-1, 1]) tramo(k * 8.9, k * (Z - 9.3), s * X, cara);
  }

  // ---------------------------------------------- el medio de los costados: el cuerpo que sale, el pórtico y la lucarna
  for (const s of [-1, 1]) {
    const cara = caraDe(s, 'z'), zf = s * (Z + 1.2), f = zf + s * 0.07;
    cuerpo(-8.2, 8.2, s * (Z - 4), zf, claro);
    vano(4.2, 6.4, 0, M + 0.9, f, cara); for (const k of [-1, 1]) { vano(1.5, 4.4, k * 5.4, M + 1.5, f, cara); claro(1.2, 4.6, 1.2, k * 7.6, H, zf - s * 0.6); }
    claro(5.4, 5, 1.6, 0, H, zf - s * 0.8); T.tejado(5.4, 1.6, 1.7, 0, H + 5, zf - s * 0.8, 'z', PIEDRA, true); vano(2.4, 3.6, 0, H + 0.6, zf + s * 0.07, cara);
    // el pórtico: un piso, con sus tres arcos y la terraza con baranda arriba
    const zp = zf + s * 2.4;
    rojo(15, B, 4.8, 0, 0, zp); claro(15.6, M - B, 5.4, 0, B, zp);
    claro(15.6, 1, 0.3, 0, M, zp + s * 2.55); for (const k of [-1, 1]) claro(0.3, 1, 5.4, k * 7.65, M, zp);
    vano(4.2, 7, 0, 0, zp + s * 2.47, cara); for (const k of [-1, 1]) vano(2.6, 5.4, k * 5, 0.6, zp + s * 2.47, cara);
    for (const k of [-1, 1]) tramo(k * 8.9, k * (X - 9.3), s * Z, cara);
  }
  // ------------------------------------------------------- el jardín: el césped, los caminos de las entradas y unos árboles
  // Sigue la manzana, que no es paralela al edificio: las cuatro esquinas de hoy (los ejes de las calles, tools/esquina.mjs)
  // corridas hacia adentro lo que ocupan la media calzada y la vereda de cada calle (a ojo sobre el suelo del visor).
  const ESQ = [[12002, 6520], [11987, 6712], [11797, 6720], [11804, 6525]].map(([px, py]) => T.deMundo(px, py)); // Córdoba y Ayacucho, Córdoba y Riobamba, Viamonte y Riobamba, Viamonte y Ayacucho
  const METE = [13, 7.5, 9, 7.5]; // de Córdoba, de Riobamba, de Viamonte y de Ayacucho
  const lado = (i) => { // la recta de cada lado de la manzana, ya corrida hacia adentro: un punto y su dirección
    const [x0, z0] = ESQ[i], [x1, z1] = ESQ[(i + 1) % 4], l = Math.hypot(x1 - x0, z1 - z0), u = [(x1 - x0) / l, (z1 - z0) / l], n = [-u[1], u[0]];
    const s = n[0] * -x0 + n[1] * -z0 > 0 ? 1 : -1; // (hacia adentro: hacia el edificio, que está en el origen)
    return [[x0 + s * n[0] * METE[i], z0 + s * n[1] * METE[i]], u];
  };
  const cruce = ([p, u], [q, v]) => { const d = u[0] * v[1] - u[1] * v[0], k = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / d; return [p[0] + u[0] * k, p[1] + u[1] * k]; };
  const LADOS = [0, 1, 2, 3].map(lado), JARDIN = LADOS.map((l, i) => cruce(LADOS[(i + 3) % 4], l));
  const enX = ([p, u], x) => p[1] + (u[1] * (x - p[0])) / u[0], enZ = ([p, u], z) => p[0] + (u[0] * (z - p[1])) / u[1]; // dónde corta un lado a una recta x = … o z = …
  T.tapete(JARDIN, PINTA.CESPED, { y: 0.1 });
  const paño = (x0, x1, z0, z1) => T.tapete([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], PINTA.BALDOSA, { y: 0.32 });
  paño(X + 3, enZ(LADOS[0], 0), -4.5, 4.5); paño(enZ(LADOS[2], 0), -X - 3, -3, 3); // los caminos de Córdoba y de Viamonte
  paño(-4, 4, Z + 6, enX(LADOS[1], 0)); paño(-4, 4, enX(LADOS[3], 0), -Z - 6); // y los de los pórticos
  paño(-PATIO, PATIO, -PATIO, PATIO); // (y el piso del patio, que no es jardín)
  for (const k of [-1, 1]) for (const x of [14, 28, 42]) for (const [l, s] of [[LADOS[1], 1], [LADOS[3], -1]]) {
    const z = enX(l, k * x); if (Math.abs(z) - Z > 7) T.arbol(k * x, (z + s * Z) / 2, 2.4); // (un árbol donde el jardín tiene ancho para uno)
  }
}
