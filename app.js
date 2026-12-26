{
const $ = s => document.querySelector(s), app = $("#app"), vent = $("#ventana");
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem("ladob." + k)) ?? d; } catch { return d; } };
const pon = (k, v) => { try { localStorage.setItem("ladob." + k, JSON.stringify(v)); } catch { } };
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const X = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4L20 20M20 4L4 20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`;
const ATR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const aviso = t => { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("on"), 2200); };
const copia = async t => { try { await navigator.clipboard.writeText(t); aviso("Copiado"); return true; } catch { aviso("No se ha podido copiar"); return false; } };
const fondo = (c, k = "#1d1430") => { document.documentElement.style.setProperty("--bg", c); app.style.color = k; document.querySelector("meta[name=theme-color]").content = c; };
const cartaSVG = i => `<div class="carta">${simbolo(i)}</div>`;
const discoMini = (a, b) => `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#1d1430"/><g fill="none" stroke="#51427a" stroke-width="2"><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="68"/><circle cx="100" cy="100" r="56"/></g><circle cx="100" cy="100" r="42" fill="${a}"/><circle cx="100" cy="100" r="8" fill="${b}"/></svg>`;
const ASTRO = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="78" cy="86" r="46" fill="#ffd230"/>${[...Array(12)].map((_, i) => `<path d="M78 30V12" stroke="#ffd230" stroke-width="9" stroke-linecap="round" transform="rotate(${i * 30} 78 86)"/>`).join("")}<circle cx="138" cy="126" r="48" fill="#ffb3d6"/><circle cx="122" cy="112" r="9" fill="#e87fb4"/><circle cx="152" cy="138" r="13" fill="#e87fb4"/><circle cx="150" cy="100" r="6" fill="#e87fb4"/></svg>`;
const DUO = `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M20 40H120C134 40 140 48 140 60V96C140 108 134 116 120 116H64L36 142V116H28C16 116 10 108 10 96V56C10 46 14 40 20 40Z" fill="#ff4a2b"/><path d="M92 84H176C186 84 192 92 192 102V140C192 150 186 158 176 158H166V184L138 158H92C80 158 76 150 76 140V102C76 92 80 84 92 84Z" fill="#1d1430"/><g fill="#fff"><circle cx="108" cy="121" r="8"/><circle cx="134" cy="121" r="8"/><circle cx="160" cy="121" r="8"/></g></svg>`;
const MONEDAS = `<svg viewBox="0 0 200 200" aria-hidden="true">${[[66, 72], [136, 82], [98, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y + 7}" r="44" fill="#b98500"/><circle cx="${x}" cy="${y}" r="44" fill="#ffd230"/><circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#e0a800" stroke-width="5"/><path d="M${x - 11} ${y - 11}h22v22h-22Z" fill="#0b6f62"/>`).join("")}</svg>`;

/* ---------- Resultado en ventana ---------- */
const bloque = b => `<div class="bl${b[2] ? " f" : ""}"><b>${b[0]}</b>${b[1]}</div>`;
let actual = null, volver = "inicio";
function abre(r, nuevo = true) {
  actual = r; volver = nuevo ? "inicio" : "coleccion";
  if (nuevo) { r.fecha = hoy(); r.id = Date.now(); pon("caja", [r, ...lee("caja", []).filter(x => !(r.unico && x.unico === r.unico && x.fecha === r.fecha))].slice(0, 40)); }
  vent.style.setProperty("--c", r.c); vent.style.setProperty("--k", r.k || "#1d1430");
  vent.innerHTML = `<div class="res"><button class="x" data-a="cierra" aria-label="Cerrar">${X}</button><p class="k">${r.juego}</p>${r.arte ? `<div class="ar">${r.arte}</div>` : ""}${r.previo || ""}<h2${r.arte || r.previo ? "" : ' style="padding-top:26px"'}>${r.t}</h2><p class="hit">${r.hit}</p>
  ${r.bl.map(bloque).join("")}${r.mas ? `<details><summary>Un poco más</summary>${r.mas.map(bloque).join("")}</details>` : ""}
  <div class="voto" id="voto"><p>¿Te pega?</p><div><button data-v="Sí">Sí</button><button data-v="A medias">A medias</button><button data-v="Qué va">Qué va</button></div></div>
  <div class="acc"><button class="btn" data-a="imagen">Compartir</button><button class="btn b" data-a="otra">${r.otra || "Otro juego"}</button></div>
  <button class="sec" data-a="ia">Seguir hablándolo con una IA</button><div id="ia"></div></div>`;
  if (!vent.open) vent.showModal(); vent.scrollTop = 0;
  if (nuevo && location.hash !== "#resultado") location.hash = "resultado";
}
const cierra = () => { vent.close(); location.hash === "#" + volver ? pinta() : location.hash = volver; };
vent.addEventListener("cancel", e => { e.preventDefault(); cierra(); });
vent.addEventListener("click", async e => {
  if (e.target === vent) return cierra();
  const b = e.target.closest("button"); if (!b) return; const r = actual;
  if (b.dataset.v) { const v = lee("votos", []).filter(x => x.id !== r.id); v.push({ id: r.id, juego: r.juego, t: r.t, v: b.dataset.v, fecha: hoy() }); pon("votos", v.slice(-100));
    const seg = b.dataset.v !== "Sí" && r.segunda; $("#voto").innerHTML = `<p>${b.dataset.v === "Sí" ? "Apuntado." : b.dataset.v === "A medias" ? "Apuntado. Quédate con la mitad buena." : "Apuntado. Tú te conoces mejor que esto."}</p>${seg ? `<button class="btn b" data-a="segunda">Ver el que casi te sale</button>` : ""}`; return; }
  const a = b.dataset.a;
  if (a === "cierra") cierra();
  if (a === "otra") { if (r.otra) { vent.close(); location.hash = r.ruta; pinta(); } else { volver = "inicio"; cierra(); } }
  if (a === "segunda") abre(fichaAnimal(r.segunda, null, true));
  if (a === "imagen") comparte(r, b);
  if (a === "ia") { b.remove(); $("#ia").innerHTML = `<div class="ias"><p>Se copia un mensaje corto con tu resultado. Pégalo en tu IA y charláis.</p><button class="btn" data-a="copiaia" style="margin:12px 0 6px">Copiar mensaje</button><a href="https://chatgpt.com" target="_blank" rel="noopener">ChatGPT</a><a href="https://gemini.google.com" target="_blank" rel="noopener">Gemini</a><a href="https://claude.ai" target="_blank" rel="noopener">Claude</a><p style="font-size:15px">Cada IA tiene su edad mínima. En Claude son 18 años.</p></div>`; }
  if (a === "copiaia") copia(`En un juego simbólico (${r.juego}) me ha salido: ${r.t}. «${r.hit}»\n${r.bl.filter(x => !x[1].includes("<")).map(x => `- ${x[0]}: ${x[1]}`).join("\n")}\n\nHáblalo conmigo. Hazme una sola pregunta por mensaje, tres como mucho, y no me repitas lo que yo te diga: dime algo que no haya visto. Respuestas de menos de 60 palabras, tono natural, sin informes ni listas. Es un juego: no predigas nada, no me diagnostiques y no me des la razón porque sí.`);
});

/* ---------- Imagen para historias (1080×1920) ---------- */
async function comparte(r, boton) {
  boton.disabled = true;
  try {
    await Promise.all([document.fonts.load("80px Titulos"), document.fonts.load("700 40px Texto")]);
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; const g = c.getContext("2d"), k = r.k || "#1d1430";
    g.fillStyle = r.c; g.fillRect(0, 0, 1080, 1920); g.textAlign = "center";
    // disco de fondo
    g.fillStyle = "#1d1430"; g.beginPath(); g.arc(540, 700, 500, 0, 7); g.fill(); g.strokeStyle = "#51427a"; g.lineWidth = 3; for (let q = 380; q < 490; q += 22) { g.beginPath(); g.arc(540, 700, q, 0, 7); g.stroke(); }
    g.fillStyle = r.et || "#fff6ea"; g.beginPath(); g.arc(540, 700, 350, 0, 7); g.fill();
    const m = (r.arte || r.mini || "").match(/<svg[\s\S]*<\/svg>/);
    if (m) { const s = m[0].replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" color="#1d1430"').replace(/var\(--papel,#fff\)/g, "#fff6ea"), im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); await im.decode(); const z = r.arte?.includes("carta") ? 380 : 490; g.drawImage(im, 540 - z / 2, 700 - z / 2, z, z); }
    g.fillStyle = k; const texto = (t, y, f, alto, ancho, max) => { let tam = f[1]; const parte = () => { g.font = f[0].replace("$", tam); const L = [""]; t.split(" ").forEach(w => { const p = (L.at(-1) + " " + w).trim(); g.measureText(p).width > ancho && L.at(-1) ? L.push(w) : L[L.length - 1] = p; }); return L; }; let L = parte(); while (L.length > max || L.some(x => g.measureText(x).width > ancho)) { tam -= 4; L = parte(); } L.forEach((x, i) => g.fillText(x, 540, y + i * tam * alto)); return y + (L.length - 1) * tam * alto; };
    texto(r.juego, 150, ["800 $px Texto", 46], 1.2, 960, 1);
    const y = texto(r.t, 1370, ["$px Titulos", 128], 1.02, 980, 2); texto(r.hit, y + 100, ["700 $px Texto", 54], 1.25, 900, 4);
    g.font = "54px Titulos"; g.fillText(NOMBRE, 540, 1820);
    const url = c.toDataURL("image/png"), blob = await new Promise(o => c.toBlob(o)), f = new File([blob], "lado-b.png", { type: "image/png" });
    let hecho = false; if (navigator.canShare?.({ files: [f] })) try { await navigator.share({ files: [f] }); hecho = true; } catch (e) { hecho = e.name === "AbortError"; }
    if (!hecho) { document.querySelector("#img")?.remove(); boton.parentElement.insertAdjacentHTML("afterend", `<div id="img"><img class="img" src="${url}" alt="Imagen para compartir: ${r.t}"><p style="text-align:center;font-weight:700">Mantén pulsada la imagen para guardarla.</p></div>`); $("#img").scrollIntoView({ block: "center" }); }
  } catch (e) { console.error(e); aviso("No se ha podido crear la imagen"); }
  boton.disabled = false;
}

/* ---------- Portada ---------- */
const JUEGOS = [
  ["animal", "Tu animal", "Ocho situaciones. No vas a adivinar cuál te sale.", "1 minuto", "#ff7f5c", "", () => bicho("ratel")],
  ["escena", "El bosque", "Imagina una escena. Al final sabrás de qué iba.", "1 minuto", "#ffd230", "", () => escenaArte("camino").replace("<svg", '<svg style="border-radius:50%"')],
  ["duo", "¿Me conoces?", "Con alguien al lado y un solo móvil.", "3 minutos · para dos", "#7cc7ff", "", () => DUO],
  ["cielo", "Tu cielo", "Sol, Luna y Ascendente, calculados de verdad.", "20 segundos", "#2b3bff", "#fff", () => ASTRO],
  ["mano", "Tu mano", "Mírate la palma. Sin fotos.", "40 segundos", "#fff6ea", "", () => manoArte("corazon")],
  ["monedas", "Tres monedas", "Piensa en algo que te ronda y tira seis veces.", "30 segundos", "#0b6f62", "#fff", () => MONEDAS]];
const color = id => { const j = JUEGOS.find(x => x[0] === id); return { c: j[4], k: j[5] || "#1d1430", juego: j[1], ruta: id, mini: j[6]() }; };
function inicio() {
  fondo("#ffb3d6"); const d = lee("dia", {}), ya = d.fecha === hoy();
  app.innerHTML = `<div class="marca"><h1>${NOMBRE}</h1><p>Lo que no sale en tu perfil</p></div>
  <button class="plato" data-a="dia" aria-label="${ya ? "Ver tu carta de hoy" : "Pinchar la carta de hoy"}"><span class="disco"><span class="et"><span class="t">${ya ? ARCANOS[d.i][0] : "Tu carta de hoy"}</span><i></i><span>${ya ? "Volver a verla" : "Toca el disco"}</span></span></span></button>
  <div class="dia"><p>Una carta al día. Mañana cambia.</p><div class="fila"><button class="btn" data-a="dia">${ya ? "Ver la de hoy" : "Pinchar la mía"}</button><a class="btn b" href="#cartas">Tirar tres</a></div></div>
  ${JUEGOS.map(j => `<a class="funda" style="--c:${j[4]};--k:${j[5] || "#1d1430"};text-decoration:none" href="#${j[0]}"><span><h2>${j[1]}</h2><p>${j[2]}</p><small>${j[3]}</small></span><span class="ar">${j[6]()}</span></a>`).join("")}`;
  document.querySelector(".funda:last-child").style.cssText += "margin-bottom:-120px;padding-bottom:150px";
}
function cartaDia() {
  let d = lee("dia", {}); const nueva = d.fecha !== hoy();
  if (nueva) { const ult = (d.ult || []).slice(-9); let i; do i = azar(22); while (ult.includes(i)); d = { fecha: hoy(), i, ult: [...ult, i] }; pon("dia", d); }
  const a = ARCANOS[d.i], r = { juego: "Carta del día", unico: "dia", c: "#ff7f5c", arte: cartaSVG(d.i), t: a[0], hit: a[1], bl: [["Lo que no ves", a[2]], ["Hoy", a[3], 1]] };
  if (nueva && !matchMedia("(prefers-reduced-motion:reduce)").matches) { $(".plato").classList.add("gira"); setTimeout(() => abre(r), 950); } else abre(r);
}

/* ---------- Piezas comunes ---------- */
const cab = (p, atras) => `<div class="cab">${atras ? `<button data-a="atras" aria-label="Pregunta anterior">${ATR}</button>` : `<a href="#inicio" aria-label="Volver al inicio">${ATR}</a>`}${p == null ? "" : `<div class="barra" role="progressbar" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso"><i style="width:${p * 100}%"></i></div>`}</div>`;
let toca = null, retro = null; // qué hacer al elegir una opción / al volver atrás
// Serie de preguntas con opciones; al acabar llama a fin(respuestas)
function serie(n, dibuja, fin) { const r = []; let quieto = false; const ver = () => { app.innerHTML = `<div class="juego">${cab(r.length / n, r.length)}<div class="entra">${dibuja(r.length)}</div></div>`; scrollTo(0, 0); quieto = false; };
  toca = i => { if (quieto) return; quieto = true; r.push(i); app.querySelectorAll(".op")[i]?.classList.add("si"); setTimeout(() => r.length === n ? fin(r) : ver(), 170); }; retro = () => { r.pop(); ver(); }; ver(); }
const ops = a => a.map((o, i) => `<button class="op" data-o="${i}">${o}</button>`).join("");
const portada = (id, arte, txt, boton, extra = "") => { const j = color(id); app.innerHTML = `<div class="juego">${cab()}<div class="ar">${arte}</div><h1>${j.juego}</h1><p class="gr">${txt}</p>${extra}<button class="btn" data-a="empieza" style="background:${j.k};color:${j.c}">${boton}</button></div>`; };
let empieza = null;

/* ---------- Animal ---------- */
const RAREZA = { "----": 8.9, "++++": 8.5, "--+-": 7.7, "-+--": 7, "+-++": 6.7, "-++-": 6.5, "+++-": 6.3, "++--": 6.3, "++-+": 6.3, "+---": 6.1, "--++": 6, "+--+": 5.2, "+-+-": 5.1, "-+++": 4.9, "---+": 4.4, "-+-+": 4.1 };
function fichaAnimal(clave, a, casi) { const b = ANIMALES[clave], bl = [];
  if (a) { bl.push(["Lo que te ha delatado", a.pistas[0]]); bl.push(["Tu mezcla", `<div class="ej">${EJES.map((e, i) => `<div><span>${e[0]}</span><u style="--p:${Math.round(50 + Math.max(-2.2, Math.min(2.2, a.z[i])) / 2.2 * 46)}%"></u><span>${e[1]}</span></div>`).join("")}</div>`]); }
  bl.push(["Dato real", b.dato], ["Prueba hoy", b.prueba, 1]); const mas = [["Ojo con esto", b.ciego]]; if (a) mas.push(["Donde no te decides", AMEDIAS[a.flojo]]);
  return { ...color("animal"), juego: casi ? "El que casi te sale" : `Tu animal · 1 de cada ${Math.round(100 / RAREZA[clave])} combinaciones`, arte: bicho(b.id), t: b.n, hit: b.hit, bl, mas, segunda: a?.segunda, otra: "Repetir" }; }
const VISTAS = {
  inicio,
  animal() { fondo("#ff7f5c"); serie(8, i => `<h2>${PREGUNTAS[i][0]}</h2>${ops(PREGUNTAS[i][1].map(o => o[0]))}${i ? "" : `<p class="nota">Contesta lo que haces, no lo que te gustaría hacer.</p>`}`, r => { const a = animal(r); abre(fichaAnimal(a.clave, a)); }); },
  escena() { fondo("#ffd230"); serie(5, i => `<div class="ar" style="border-radius:30px;overflow:hidden;background:#fff3c4">${escenaArte(ESCENA[i][0])}</div><h2>${ESCENA[i][1]}</h2>${ops(ESCENA[i][3].map(o => o[0]))}`, r => abre({ ...color("escena"), et: "#fff3c4", arte: escenaArte(ESCENA[r[4] % 2 ? 2 : 0][0]).replace("<svg", '<svg style="border-radius:50%"'), t: "El bosque eras tú", hit: ESCENA[4][3][r[4]][1], bl: ESCENA.slice(0, 4).map((e, i) => [e[2], e[3][r[i]][1]]).concat([["Para darle una vuelta", "¿Cuál de las cuatro te ha molestado un poco? Empieza por esa.", 1]]), otra: "Repetir" })); },
  mano() { fondo("#fff6ea"); serie(4, i => `<div class="ar">${manoArte(MANO[i][0])}</div><h2>${MANO[i][1]}</h2>${ops(MANO[i][3].map(o => o[0]))}<p class="nota">${i ? "Si dudas, la que más se parezca." : "Usa la mano con la que escribes. Con buena luz se ve mejor."}</p>`, r => abre({ ...color("mano"), et: "#ffb3d6", c: "#ffb3d6", arte: manoArte(["corazon", "cabeza", "vida"][azar(3)]), t: ["Corazón de película", "Corazón con llave", "Corazón en equilibrio"][r[0]], hit: ["Cabeza práctica", "Cabeza con imaginación", "Cabeza rápida"][r[1]] + " y " + ["energía hacia fuera.", "energía bien administrada.", "rumbo cambiante."][r[2]], bl: MANO.map((m, i) => [m[2], m[3][r[i]][1]]), otra: "Repetir" })); },
  cielo() { fondo("#2b3bff", "#fff"); const g = lee("nac", {});
    portada("cielo", ASTRO, "Lo que se ve, lo que sientes y lo que creen al conocerte.", "Calcular", `<div id="err"></div><label>Fecha de nacimiento<input type="date" id="fecha" min="1930-01-01" max="${hoy()}" value="${/^\d{4}-\d\d-\d\d$/.test(g.f) ? g.f : ""}"></label><label>Hora <small>(si no la sabes, déjala vacía)</small><input type="time" id="hora" value="${/^\d\d:\d\d$/.test(g.h) ? g.h : ""}"></label><label>Dónde naciste <small>(o la ciudad más cercana)</small><select id="ciudad">${CIUDADES.map((c, i) => `<option value="${i}"${i === (g.c ?? 0) ? " selected" : ""}>${c[0]}</option>`).join("")}</select></label>`);
    empieza = () => { const f = $("#fecha").value, h = $("#hora").value, c = +$("#ciudad").value; if (!f || f > hoy() || f < "1930-01-01") { $("#err").innerHTML = `<p class="error" role="alert">Falta una fecha de nacimiento válida.</p>`; return; } pon("nac", { f, h, c });
      const r = cielo(f, h, CIUDADES[c]), nom = a => a.map(s => SIGNOS[s]).join(" o "), s = r.sol[0], l = r.luna[0], bl = [];
      if (r.sol.length > 1) bl.push(["Naciste el día del cambio", `Ese día el Sol pasó de ${SIGNOS[r.sol[0]]} a ${SIGNOS[r.sol[1]]}. Con la hora sabrías cuál es el tuyo.`]);
      else bl.push([`Sol en ${SIGNOS[s]}: lo que se ve`, SOL[s]]);
      bl.push([`Luna en ${nom(r.luna)}: lo que sientes`, r.luna.length > 1 ? "La Luna cambió de signo ese día. Pregunta tu hora de nacimiento y sal de dudas." : LUNA[l]]);
      bl.push(r.asc == null ? ["Ascendente: falta la hora", "Suele estar en el certificado literal de nacimiento. O pregunta en casa."] : [`Ascendente ${SIGNOS[r.asc]}: lo que creen al conocerte`, ASC[r.asc]]);
      const mas = [[`Tu año ${new Date().getFullYear()}, según la numerología`, ANIO[r.anio]], [`Tu número: ${r.vida}`, VIDA[r.vida]]];
      const claro = r.sol.length < 2 && r.luna.length < 2; abre({ ...color("cielo"), et: "#1626b8", arte: ASTRO, t: r.sol.length > 1 ? nom(r.sol) : `${SIGNOS[s]} con Luna en ${nom(r.luna)}`, hit: claro ? CHOQUES[[s % 4, l % 4].sort().join("")] : "Te falta un dato para tener el retrato entero: la hora.", bl, mas, otra: "Cambiar datos" }); }; },
  cartas() { fondo("#ff7f5c"); app.innerHTML = `<div class="juego">${cab()}<div class="cartas">${[2, 10, 17].map(i => `<div class="carta">${simbolo(i)}</div>`).join("")}</div><h1>Tres cartas</h1><p class="gr">¿Sobre qué? Piénsalo, no hace falta escribirlo.</p>${ops(Object.keys(TEMAS))}</div>`;
    toca = i => { const m = [...Array(22).keys()], s = [0, 0, 0].map(() => m.splice(azar(m.length), 1)[0]), tema = Object.keys(TEMAS)[i], p = TEMAS[tema];
      abre({ juego: `Tres cartas · ${tema}`, c: "#ff7f5c", ruta: "cartas", mini: simbolo(s[2]), previo: `<div class="cartas">${s.map(x => `<div class="carta">${simbolo(x)}${ARCANOS[x][0]}</div>`).join("")}</div>`, t: ARCANOS[s[2]][0], hit: ARCANOS[s[2]][3], bl: [[`${POSICIONES[0]} · ${ARCANOS[s[0]][0]}`, ARCANOS[s[0]][1]], [`${POSICIONES[1]} · ${ARCANOS[s[1]][0]}`, ARCANOS[s[1]][2]], ["La pregunta", p[azar(p.length)], 1]], otra: "Tirar otra vez" }); }; },
  monedas() { fondo("#0b6f62", "#fff"); const v = []; let ocupado = false;
    const ver = c => { app.innerHTML = `<div class="juego">${cab(v.length / 6)}<h2>${v.length ? ["", "Una línea. Faltan cinco.", "Dos. Sigue pensando en lo mismo.", "Tres. Vas por la mitad.", "Cuatro.", "La última."][v.length] || "Ya está." : "Piensa en algo que te ronda. Sin decirlo."}</h2><div class="lineas" aria-hidden="true">${[...Array(6)].map((_, i) => v[i] ? `<div class="${v[i] === 6 || v[i] === 9 ? "m" : ""}">${v[i] % 2 ? "<i></i>" : "<i></i><i></i>"}</div>` : `<div class="v"><i></i></div>`).join("")}</div><div class="mon${c ? " cae" : ""}">${(c || [3, 2, 3]).map(x => `<span>${x === 3 ? "B" : "A"}</span>`).join("")}</div><button class="btn" data-a="empieza" style="background:#fff;color:#0b6f62">${v.length ? "Otra vez" : "Tirar"}</button></div>`; };
    ver(); empieza = () => { if (ocupado) return; ocupado = true; const c = [0, 0, 0].map(() => 2 + azar(2)); v.push(c[0] + c[1] + c[2]); ver(c); if (v.length < 6) setTimeout(() => ocupado = false, 350); else setTimeout(() => { const [a, b] = hexagramas(v), h = HEX[a];
      const L = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="50" fill="#fff6ea"/>${v.map((x, i) => { const y = 74 - i * 10.4; return x % 2 ? `<path d="M26 ${y}H74" stroke="#1d1430" stroke-width="6"/>` : `<path d="M26 ${y}H46M54 ${y}H74" stroke="#1d1430" stroke-width="6"/>`; }).join("")}</svg>`;
      abre({ ...color("monedas"), arte: L, t: h[0], hit: h[1], bl: [a === b ? ["No se mueve", "Ninguna línea cambia: la situación está bastante quieta. Lo que ves es lo que hay."] : [`Va hacia: ${HEX[b][0]}`, HEX[b][1]], ["De dónde sale", `Es el hexagrama ${a} del I Ching, un libro chino con más de dos mil años. Las frases son nuestras.`], ["Ahora tú", "¿En qué pensabas? Si la respuesta te ha dado rabia, ya sabes qué querías oír.", 1]], otra: "Tirar otra vez" }); }, 800); }; },
  duo() { fondo("#7cc7ff"); portada("duo", DUO, "Tú contestas ocho dilemas en secreto. Luego pasas el móvil e intenta adivinar qué has puesto.", "Empiezo yo"); empieza = () => { const m = [...DILEMAS.keys()], q = [...Array(8)].map(() => DILEMAS[m.splice(azar(m.length), 1)[0]]);
      serie(8, i => `<p class="nota" style="margin:0 0 8px">Contestas tú. Que no mire nadie.</p><h2>¿Qué prefieres?</h2>${ops(q[i])}`, A => {
        app.innerHTML = `<div class="juego">${cab()}<div class="ar">${DUO}</div><h1>Pasa el móvil</h1><p class="gr">Ahora le toca adivinar qué has contestado. Tú, cara de póker.</p><button class="btn" data-a="empieza">Ya lo tengo yo</button></div>`;
        empieza = () => serie(8, i => `<p class="nota" style="margin:0 0 8px">¿Qué ha contestado la otra persona?</p><h2>Diría que prefiere…</h2>${ops(q[i])}`, B => { const mal = q.map((x, i) => [x, i]).filter(([, i]) => A[i] !== B[i]), n = 8 - mal.length;
          abre({ ...color("duo"), arte: DUO, et: "#fff6ea", t: `${n} de 8`, hit: n >= 7 ? "Da un poco de miedo lo bien que te conoce." : n >= 5 ? "Te conoce bien. Le faltan un par de capítulos." : n >= 3 ? "Al azar saldrían unas cuatro. Os toca una cena larga." : "Fallar tanto también tiene mérito. Tenéis tema para rato.", bl: [...mal.slice(0, 3).map(([x, i]) => [`Creía que «${x[B[i]].toLowerCase()}»`, `Pero elegiste «${x[A[i]].toLowerCase()}».`]), mal.length ? ["Ahora hablad", "Elegid el fallo que más os sorprenda y explicad por qué. Luego, cambiad los papeles.", 1] : ["Ahora al revés", "Pleno. Cambiad los papeles, a ver si es mutuo.", 1]], otra: "Otra ronda" }); }); }); }; },
  coleccion() { fondo("#ffb3d6"); const c = lee("caja", []); app.innerHTML = `<div class="juego"><h1>Mi caja</h1>${c.length ? `<p>Lo que te ha ido saliendo. Solo está en este móvil.</p><div class="col">${c.map((r, i) => `<button class="pz" data-i="${i}" style="--c:${r.c === "#ffb3d6" ? "#fff6ea" : r.c};--k:${r.k || "#1d1430"}"><span class="ar" style="display:block">${r.arte || `<span class="carta" style="display:block">${r.mini}</span>`}</span><span><span class="t" style="display:block">${r.t}</span><small>${new Date(r.fecha + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" })}</small></span></button>`).join("")}</div><button class="sec" data-a="vacia" style="margin-top:24px">Vaciar la caja</button>` : `<div class="ar">${discoMini("#ff4a2b", "#ffb3d6")}</div><p class="gr">Aún no hay nada. Cada resultado se guarda aquí solo.</p><a class="btn" href="#animal">Empezar por mi animal</a>`}</div>`; },
  info() { fondo("#ffb3d6"); const v = lee("votos", []); app.innerHTML = `<div class="juego info"><h1>Sobre esto</h1>
    <section><h2>Es un juego</h2><p>Ni las cartas, ni los signos, ni las rayas de la mano predicen nada ni dicen cómo eres. No tienen base científica. Sirven para pensar en algo desde otro lado, y para reírse.</p><p>Si una frase te pega mucho, quizá le pegue a mucha gente. Se llama efecto Forer.</p></section>
    <section><h2>Tus datos</h2><p>Todo se calcula y se guarda en tu móvil. No hay cuenta, ni fotos, ni se envía nada. Si sigues con una IA, ahí mandan sus normas.</p><button class="sec" data-a="borra">Borrar todo lo guardado</button></section>
    <section><h2>¿Has probado la app?</h2><p>${v.length ? `Llevas ${v.length} ${v.length === 1 ? "resultado votado" : "resultados votados"}.` : "Vota «¿Te pega?» en cada resultado."} Añade lo que sobra, lo que aburre o lo que da vergüenza ajena. Sin piedad.</p><label for="nota" style="margin:12px 0 0">Tu opinión</label><textarea id="nota"></textarea><button class="btn" data-a="opina">Copiar mi opinión</button></section>
    <section><h2>Si estás mal de verdad</h2><p>Esto no ayuda con eso. Hablar con alguien, sí. En España, gratis y a cualquier hora:</p><p><a href="tel:024">024</a> si piensas en hacerte daño.<br><a href="tel:900202010">900 20 20 10</a> si tienes menos de 18 (ANAR).<br><a href="tel:112">112</a> si es una emergencia.</p></section></div>`; const n = $("#nota"); n.value = lee("nota", ""); n.oninput = () => pon("nota", n.value); }
};
let seguro = 0;
app.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const a = b.dataset.a;
  if (b.dataset.o) toca?.(+b.dataset.o); if (b.dataset.i) abre(lee("caja", [])[b.dataset.i], false);
  if (a === "dia") cartaDia(); if (a === "atras") retro?.(); if (a === "empieza") empieza?.();
  if (a === "opina") { const v = lee("votos", []); copia(`Mi opinión de ${NOMBRE}\n${v.map(x => `- ${x.juego}: ${x.t} → ${x.v}`).join("\n")}\n\n${$("#nota").value}`); }
  if (a === "borra" || a === "vacia") { if (Date.now() - seguro > 4000) { seguro = Date.now(); b.textContent = "Toca otra vez para borrar"; return; } seguro = 0; (a === "vacia" ? ["caja"] : ["caja", "votos", "nota", "nac", "dia"]).forEach(k => { try { localStorage.removeItem("ladob." + k); } catch { } }); pinta(); aviso("Borrado"); } });
function pinta() { const h = location.hash.slice(1); if (h === "resultado") { if (!vent.open) location.replace("#inicio"); return; } if (vent.open) vent.close(); toca = retro = empieza = null; const v = VISTAS[h] ? h : "inicio"; VISTAS[v](); scrollTo(0, 0);
  document.querySelectorAll("nav a").forEach(n => n.classList.toggle("on", n.hash === "#" + v)); document.querySelector("nav").style.display = ["inicio", "coleccion", "info"].includes(v) ? "" : "none"; }
addEventListener("hashchange", pinta); pinta();
if ("serviceWorker" in navigator && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register("sw.js").catch(() => { });
}
