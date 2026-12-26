// Cálculos: todo ocurre en el teléfono, sin enviar nada.
const rad = Math.PI / 180, sen = x => Math.sin(x * rad), cs = x => Math.cos(x * rad), n360 = x => ((x % 360) + 360) % 360;
const juliano = ms => ms / 86400000 + 2440587.5;
function solLon(jd) { const T = (jd - 2451545) / 36525, M = 357.52911 + 35999.05029 * T;
  return n360(280.46646 + 36000.76983 * T + (1.914602 - 0.004817 * T) * sen(M) + 0.019993 * sen(2 * M) + 0.000289 * sen(3 * M) - 0.00569 - 0.00478 * sen(125.04 - 1934.136 * T)); }
function lunaLon(jd) { const T = (jd - 2451545) / 36525 + 2e-8,
  L = 218.3164477 + 481267.88123421 * T, D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, m = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
  const t = [[0,0,1,0,6.288774],[2,0,-1,0,1.274027],[2,0,0,0,.658314],[0,0,2,0,.213618],[0,1,0,0,-.185116],[0,0,0,2,-.114332],[2,0,-2,0,.058793],[2,-1,-1,0,.057066],[2,0,1,0,.053322],[2,-1,0,0,.045758],[0,1,-1,0,-.040923],[1,0,0,0,-.03472],[0,1,1,0,-.030383],[2,0,0,-2,.015327],[0,0,1,2,-.012528],[0,0,1,-2,.01098],[4,0,-1,0,.010675],[0,0,3,0,.010034],[4,0,-2,0,.008548],[2,1,-1,0,-.007888],[2,1,0,0,-.006766],[1,0,-1,0,-.005163]];
  return n360(L + t.reduce((s, [d, a, b, f, c]) => s + c * sen(d * D + a * M + b * m + f * F), 0) - 0.00478 * sen(125.04 - 1934.136 * T)); }
function ascendente(jd, lat, lon) { const T = (jd - 2451545) / 36525, e = 23.4393 - 0.013 * T,
  r = n360(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T + lon);
  return n360(Math.atan2(cs(r), -(sen(r) * cs(e) + Math.tan(lat * rad) * sen(e))) / rad); }
// Hora local -> UTC con el cambio de hora que había ese año en esa ciudad
function aUTC(y, mo, d, h, mi, zona) { const obj = Date.UTC(y, mo - 1, d, h, mi);
  const f = new Intl.DateTimeFormat("en-US", { timeZone: zona, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
  let u = obj; for (let i = 0; i < 3; i++) { const p = {}; f.formatToParts(new Date(u)).forEach(x => p[x.type] = +x.value); u += obj - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); } return u; }
const signo = g => Math.floor(g / 30) % 12;
const sumaCifras = n => { while (n > 9) n = String(n).split("").reduce((a, b) => a + +b, 0); return n; };
function cielo(fecha, hora, ciudad) { const [y, m, d] = fecha.split("-").map(Number), [n, lat, lon, z] = ciudad;
  const par = (fn, a, b) => { const x = signo(fn(juliano(a))), w = signo(fn(juliano(b))); return x === w ? [x] : [x, w]; };
  const r = { vida: sumaCifras(String(y) + m + d), anio: sumaCifras(String(new Date().getFullYear()) + m + d) };
  if (hora) { const [h, mi] = hora.split(":").map(Number), u = aUTC(y, m, d, h, mi, z), j = juliano(u); r.sol = [signo(solLon(j))]; r.luna = [signo(lunaLon(j))]; r.asc = signo(ascendente(j, lat, lon)); }
  else { const a = aUTC(y, m, d, 0, 0, z), b = aUTC(y, m, d, 23, 59, z); r.sol = par(solLon, a, b); r.luna = par(lunaLon, a, b); }
  return r; }
const M_ = "Europe/Madrid";
const CIUDADES = [["Motril",36.75,-3.52],["Granada",37.18,-3.6],["A Coruña",43.36,-8.41],["Albacete",38.99,-1.86],["Alicante",38.35,-.48],["Almería",36.84,-2.46],["Ávila",40.66,-4.7],["Badajoz",38.88,-6.97],["Barcelona",41.39,2.17],["Bilbao",43.26,-2.93],["Burgos",42.34,-3.7],["Cáceres",39.48,-6.37],["Cádiz",36.53,-6.29],["Cartagena",37.6,-.99],["Castellón",39.99,-.04],["Ceuta",35.89,-5.32],["Ciudad Real",38.99,-3.93],["Córdoba",37.89,-4.78],["Cuenca",40.07,-2.13],["Gijón",43.53,-5.66],["Girona",41.98,2.82],["Guadalajara",40.63,-3.17],["Huelva",37.26,-6.94],["Huesca",42.14,-.41],["Jaén",37.77,-3.79],["Jerez",36.69,-6.14],["León",42.6,-5.57],["Lleida",41.62,.63],["Logroño",42.47,-2.45],["Lugo",43.01,-7.56],["Madrid",40.42,-3.7],["Málaga",36.72,-4.42],["Marbella",36.51,-4.88],["Melilla",35.29,-2.94],["Murcia",37.99,-1.13],["Ourense",42.34,-7.86],["Oviedo",43.36,-5.85],["Palencia",42.01,-4.53],["Palma",39.57,2.65],["Pamplona",42.81,-1.65],["Pontevedra",42.43,-8.64],["Salamanca",40.97,-5.66],["San Sebastián",43.32,-1.98],["Santander",43.46,-3.81],["Santiago de Compostela",42.88,-8.54],["Segovia",40.94,-4.11],["Sevilla",37.39,-5.99],["Soria",41.76,-2.46],["Tarragona",41.12,1.25],["Teruel",40.34,-1.11],["Toledo",39.86,-4.03],["Valencia",39.47,-.38],["Valladolid",41.65,-4.72],["Vigo",42.24,-8.72],["Vitoria",42.85,-2.67],["Zamora",41.5,-5.74],["Zaragoza",41.65,-.89]].map(c => [...c, M_]).concat([["Las Palmas",28.12,-15.43,"Atlantic/Canary"],["Santa Cruz de Tenerife",28.46,-16.25,"Atlantic/Canary"],
["Berlín",52.52,13.4,"Europe/Berlin"],["Bogotá",4.71,-74.07,"America/Bogota"],["Bucarest",44.43,26.1,"Europe/Bucharest"],["Buenos Aires",-34.6,-58.38,"America/Argentina/Buenos_Aires"],["Caracas",10.48,-66.9,"America/Caracas"],["Casablanca",33.57,-7.59,"Africa/Casablanca"],["Ciudad de México",19.43,-99.13,"America/Mexico_City"],["La Habana",23.11,-82.37,"America/Havana"],["Lima",-12.05,-77.04,"America/Lima"],["Lisboa",38.72,-9.14,"Europe/Lisbon"],["Londres",51.51,-.13,"Europe/London"],["Nueva York",40.71,-74.01,"America/New_York"],["París",48.86,2.35,"Europe/Paris"],["Quito",-.18,-78.47,"America/Guayaquil"],["Roma",41.9,12.5,"Europe/Rome"],["Santiago de Chile",-33.45,-70.67,"America/Santiago"],["Santo Domingo",18.49,-69.93,"America/Santo_Domingo"]]);

// Animal: se comparan las respuestas con la media de todas las posibles, para que ningún animal salga por defecto
function medias() { return [0, 1, 2, 3].map(e => { let m = 0, v = 0; PREGUNTAS.forEach(([, ops]) => { const a = ops.map(o => o[1][e]), k = a.reduce((x, y) => x + y) / 4; m += k; v += a.reduce((s, x) => s + (x - k) ** 2, 0) / 4; }); return [m, Math.sqrt(v)]; }); }
const MED = medias();
function animal(resp) { const ops = resp.map((r, i) => PREGUNTAS[i][1][r]);
  const z = [0, 1, 2, 3].map(e => (ops.reduce((s, o) => s + o[1][e], 0) - MED[e][0]) / MED[e][1] + .001), cl = z.map(x => x > 0 ? "+" : "-");
  const flojo = z.reduce((b, x, i) => Math.abs(x) < Math.abs(z[b]) ? i : b, 0), otro = [...cl]; otro[flojo] = otro[flojo] === "+" ? "-" : "+";
  // las dos respuestas que más han inclinado la balanza
  const peso = ops.map((o, i) => [o[1].reduce((s, v, e) => s + v * Math.sign(z[e]) * Math.min(2, Math.abs(z[e])), 0), i]).sort((a, b) => b[0] - a[0]);
  return { clave: cl.join(""), segunda: otro.join(""), z, flojo, pistas: peso.slice(0, 2).map(p => ops[p[1]][2]) }; }

// Monedas: 6/9 son líneas que cambian
const azar = n => { const a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
const TRI = ["111", "110", "101", "100", "011", "010", "001", "000"];
const REY = [[1,10,13,25,44,6,33,12],[43,58,49,17,28,47,31,45],[14,38,30,21,50,64,56,35],[34,54,55,51,32,40,62,16],[9,61,37,42,57,59,53,20],[5,60,63,3,48,29,39,8],[26,41,22,27,18,4,52,23],[11,19,36,24,46,7,15,2]];
const hexDe = l => REY[TRI.indexOf(l.slice(3).join(""))][TRI.indexOf(l.slice(0, 3).join(""))];
const hexagramas = v => { const a = v.map(x => x % 2), b = v.map(x => x === 6 ? 1 : x === 9 ? 0 : x % 2); return [hexDe(a), hexDe(b)]; };
