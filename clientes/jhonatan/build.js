// Página web de Centro Automotriz Jhonatan y Mecánica Integral (cliente de Tu Web Ya).
// Uso: node clientes/jhonatan/build.js   → escribe docs/clientes/jhonatan/index.html y favicon.svg
// Para actualizar la página, cambia solo el bloque DATOS y vuelve a ejecutar.
const fs = require('fs');
const path = require('path');

// ======================= DATOS DEL CLIENTE =======================
const DATOS = {
  // true mientras el cliente no haya confirmado servicios, horario y fotos (muestra un aviso y no aparece en Google)
  vistaPrevia: true,
  nombre: 'Centro Automotriz Jhonatan',
  nombre2: 'y Mecánica Integral',
  eslogan: 'Especialistas en Hyundai, Kia, Ford y Mazda',
  descripcion: 'Centro de servicio y mecánica en general para todo tipo de vehículo.',
  marcas: ['Hyundai', 'Kia', 'Ford', 'Mazda'],
  whatsapp: '18297274648',          // con el 1 delante, sin guiones
  telefono: '829-727-4648',
  ciudad: 'Santo Domingo',
  // Uno o dos talleres. Para el segundo, copia el bloque y cambia los datos.
  talleres: [
    { nombre: 'Taller', direccion: 'Calle Rafael J. Castillo, Santo Domingo', whatsapp: '18297274648', telefono: '829-727-4648' },
  ],
  horario: [
    ['Lunes a viernes', '8:00 a.m. – 6:00 p.m.'],
    ['Sábado', '8:00 a.m. – 1:00 p.m.'],
    ['Domingo', 'Cerrado'],
  ],
  servicios: [
    ['diag', 'Diagnóstico computarizado', 'Escaneamos su vehículo y le decimos qué tiene antes de reparar.'],
    ['freno', 'Frenos', 'Pastillas, discos, bandas y líquido de frenos.'],
    ['susp', 'Suspensión y tren delantero', 'Amortiguadores, rótulas, bujes y terminales.'],
    ['aceite', 'Cambio de aceite y filtros', 'Mantenimiento preventivo y revisión general.'],
    ['motor', 'Motor y transmisión', 'Reparación, ajuste y mantenimiento.'],
    ['aire', 'Aire acondicionado', 'Carga de gas, fugas y reparación.'],
    ['luz', 'Electricidad automotriz', 'Batería, alternador, arranque y luces.'],
    ['goma', 'Mecánica en general', 'Para todo tipo de vehículo, no solo estas marcas.'],
  ],
  // Fotos del taller: pon los archivos en docs/clientes/jhonatan/fotos/ y escribe aquí [archivo, descripción]
  fotos: [],
  url: 'https://erimardoh-alt.github.io/TuWebYa/clientes/jhonatan/',
};
// =================================================================

const OUT = path.join(__dirname, '../../docs/clientes/jhonatan/');
const D = DATOS;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nombreCompleto = `${D.nombre} ${D.nombre2}`;
const tel = t => '+1' + t.replace(/\D/g, '');

const ic = d => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  diag: ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M6 11h3l1.5-3 3 6 1.5-3H18"/><path d="M9 20h6M12 16v4"/>'),
  freno: ic('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M5.5 7.5A8 8 0 0 1 12 4"/><path d="M15.5 4.8c2 .8 3.4 2.4 4 4.2" stroke-width="3.2"/>'),
  susp: ic('<path d="M12 2v3M12 19v3"/><path d="M7 5h10M7 19h10"/><path d="M8 8l8 2-8 2 8 2-8 2"/>'),
  aceite: ic('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>'),
  motor: ic('<path d="M4 9h3l2-2h5l2 2h2v3h2v4h-2v2h-4l-2 2H8l-2-2H4z"/><path d="M10 7V5h4v2"/>'),
  aire: ic('<path d="M12 2v20M4 7l16 10M20 7L4 17"/><path d="M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/>'),
  luz: ic('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  goma: ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/>'),
};
const wrench = (s = 24, c = '#fff') => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L3 18l3 3 6.4-6.4a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>`;
const waIcon = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>`;
const telIcon = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/></svg>`;
const pinIcon = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
function gear(cx, cy, R, r, n) {
  const p = [];
  for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, rad = (i % 4 < 2) ? R : r; p.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`); }
  return `M${p.join('L')}Z`;
}
const maps = t => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${nombreCompleto}, ${t.direccion}`);
const mapSvg = `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <g stroke="#2A2F38" stroke-width="10" fill="none"><path d="M-10 60H410M-10 150H410M80-10V210M250-10V210M330-10V210"/></g>
  <g stroke="#3A404B" stroke-width="16" fill="none"><path d="M-10 108C120 96 260 122 410 98"/></g>
  <g fill="#20252D"><rect x="95" y="0" width="140" height="48" rx="4"/><rect x="265" y="122" width="52" height="70" rx="4"/><rect x="0" y="0" width="66" height="46" rx="4"/><rect x="345" y="0" width="60" height="48" rx="4"/><rect x="95" y="124" width="140" height="18" rx="4"/></g></svg>`;

const unTaller = D.talleres.length === 1;
const ld = {
  '@context': 'https://schema.org', '@type': 'AutoRepair', name: nombreCompleto, description: `${D.eslogan}. ${D.descripcion}`,
  telephone: tel(D.telefono), url: D.url,
  address: { '@type': 'PostalAddress', streetAddress: D.talleres[0].direccion, addressLocality: D.ciudad, addressCountry: 'DO' },
};

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(nombreCompleto)} · Taller en ${esc(D.ciudad)}</title>
<meta name="description" content="${esc(D.eslogan)}. ${esc(D.descripcion)} Pida su cita por WhatsApp: ${esc(D.telefono)}.">
${D.vistaPrevia ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#0F1115">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(nombreCompleto)}">
<meta property="og:description" content="${esc(D.eslogan)}. Pida su cita por WhatsApp.">
<meta property="og:url" content="${D.url}">
<meta property="og:image" content="${D.url}og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/barlow-condensed-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
@font-face{font-family:'Barlow Condensed';font-weight:700;font-display:swap;src:url(fonts/barlow-condensed-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:'Barlow Condensed';font-weight:800;font-display:swap;src:url(fonts/barlow-condensed-latin-800-normal.woff2) format('woff2')}
@font-face{font-family:'Barlow';font-weight:400;font-display:swap;src:url(fonts/barlow-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Barlow';font-weight:500;font-display:swap;src:url(fonts/barlow-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Barlow';font-weight:600;font-display:swap;src:url(fonts/barlow-latin-600-normal.woff2) format('woff2')}
:root{--bg:#0F1115;--s1:#171A20;--s2:#1F232B;--ln:#2B3039;--tx:#F3F3F1;--mu:#A6ACB6;--ac:#E5412F;--ok:#25D366}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;background:var(--bg);color:var(--tx);font:400 17px/1.5 Barlow,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--ac);outline-offset:3px;border-radius:6px}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.prev{background:#F59E0B;color:#1E2430;font:600 13px/1.35 Barlow,sans-serif;text-align:center;padding:8px 16px}
header{position:sticky;top:0;z-index:5;background:rgba(15,17,21,.94);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid var(--ln)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:68px;gap:14px}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.mk{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:10px;background:var(--ac)}
.bn{min-width:0}.bn b{display:block;font:800 20px/1.05 'Barlow Condensed',sans-serif;letter-spacing:.02em;text-transform:uppercase}
.bn small{display:block;font:500 13px/1.2 Barlow;color:var(--mu)}
nav.links{display:none;gap:26px;font:600 15px/1 Barlow;color:#D2D5DA}
nav.links a:hover{color:var(--tx)}
.call{flex:none;display:inline-flex;align-items:center;gap:7px;border:1.5px solid var(--ln);border-radius:999px;padding:10px 16px;font:600 15px/1 Barlow}
.call:hover{border-color:var(--mu)}
.hero{position:relative;overflow:hidden;padding:46px 0 0}
.hero .g{position:absolute;right:-120px;top:10px;width:330px;height:330px;opacity:.09;pointer-events:none}
.hgrid{position:relative}
.eyebrow{display:inline-block;font:600 13px/1.3 Barlow;letter-spacing:.12em;text-transform:uppercase;color:var(--ac)}
h1,h2,h3{font-family:'Barlow Condensed',sans-serif;text-transform:uppercase;margin:0}
h1{font-weight:800;font-size:58px;line-height:.95;margin-top:14px;max-width:11ch}
h1 span{color:var(--ac)}
.hero p.lead{color:#D2D5DA;font-size:18px;margin:18px 0 0;max-width:36ch}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:12px;padding:15px 20px;font:600 17px/1 Barlow;border:0;cursor:pointer;transition:filter .15s}
.btn:hover{filter:brightness(1.08)}
.btn.wa{background:var(--ok);color:#06210F}
.btn.ln{border:1.5px solid var(--ln);background:transparent;color:var(--tx)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:28px 0 34px}
.chips span{background:var(--s2);border-radius:999px;padding:7px 13px;font:500 14px/1 Barlow;color:#D2D5DA}
.info{display:none}
.stripe{height:14px;background:repeating-linear-gradient(-45deg,var(--ac) 0 14px,var(--bg) 14px 28px)}
section{padding:56px 0}
h2{font-weight:800;font-size:40px;line-height:1}
.sub{color:var(--mu);margin:8px 0 0}
.marcas{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:26px}
.marca{display:grid;place-items:center;height:92px;border-radius:16px;background:var(--s1);border:1px solid var(--ln);font:800 30px/1 'Barlow Condensed',sans-serif;letter-spacing:.06em;text-transform:uppercase}
.nota{margin:18px 0 0;color:#D2D5DA}
.nota b{color:var(--ac)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:26px}
.card{background:var(--s1);border:1px solid var(--ln);border-radius:16px;padding:18px 16px}
.card .i{color:var(--ac)}
.card h3{font-weight:700;font-size:21px;line-height:1.05;margin:12px 0 6px;letter-spacing:.01em}
.card p{margin:0;color:var(--mu);font-size:15px;line-height:1.4}
.alt{background:var(--s1);border-block:1px solid var(--ln)}
.steps{display:grid;gap:14px;margin-top:24px;counter-reset:s}
.steps div{display:flex;gap:16px;align-items:center;background:var(--bg);border:1px solid var(--ln);border-radius:14px;padding:16px}
.steps div::before{counter-increment:s;content:counter(s);flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--ac);font:800 24px/1 'Barlow Condensed',sans-serif}
.fotos{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:24px}
.fotos figure{margin:0;border-radius:14px;overflow:hidden;background:var(--s2);aspect-ratio:4/3}
.fotos img{width:100%;height:100%;object-fit:cover;display:block}
form{display:grid;gap:14px;margin-top:24px;background:var(--s1);border:1px solid var(--ln);border-radius:18px;padding:20px}
label{display:grid;gap:6px;font:600 14px/1.2 Barlow;color:#D2D5DA}
label .op{font-weight:400;color:var(--mu)}
input,select,textarea{width:100%;background:var(--bg);color:var(--tx);border:1.5px solid var(--ln);border-radius:11px;padding:13px 14px;font:400 16px/1.3 Barlow}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--ac)}
textarea{min-height:84px;resize:vertical}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
form .btn{width:100%;font-size:18px;padding:17px}
.err{color:#FF8A7A;font-size:14px;margin:0}
.err:empty{display:none}
.taller+.taller{margin-top:34px}
.taller h3{font-weight:700;font-size:24px;margin-bottom:4px}
.map{position:relative;height:200px;border-radius:16px;overflow:hidden;background:#1A1E25;border:1px solid var(--ln);margin-top:16px}
.map svg{position:absolute;inset:0;width:100%;height:100%}
.pin{position:absolute;left:50%;top:44%;transform:translate(-50%,-100%);display:grid;justify-items:center}
.pin b{background:var(--ac);color:#fff;font:800 15px/1 'Barlow Condensed',sans-serif;letter-spacing:.06em;padding:8px 11px;border-radius:9px;box-shadow:0 8px 20px rgba(0,0,0,.45)}
.pin i{width:12px;height:12px;background:var(--ac);transform:rotate(45deg);margin-top:-7px}
.addr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:16px}
.addr p{margin:0;font-weight:600;display:flex;gap:8px;align-items:flex-start}
.addr p svg{flex:none;margin-top:3px;color:var(--ac)}
.hh{margin-top:34px}
.hours{margin-top:20px;border:1px solid var(--ln);border-radius:16px;overflow:hidden;background:var(--bg)}
.hours div{display:flex;justify-content:space-between;gap:12px;padding:14px 16px;border-top:1px solid var(--ln)}
.hours div:first-child{border-top:0}
.hours span{color:var(--mu);text-align:right;white-space:nowrap}
.hours .hoy{background:rgba(229,65,47,.1)}
.hours .hoy b::after{content:"Hoy";display:block;color:var(--ac);font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-top:2px}
.cta{background:var(--ac);border-radius:20px;padding:30px 22px;display:grid;gap:18px}
.cta h2{font-size:38px}
.cta p{margin:0;font-size:18px}
.cta .btn{background:#fff;color:#111;justify-self:start}
footer{border-top:1px solid var(--ln);padding:34px 0 110px;color:var(--mu);font-size:15px}
footer .fg{display:grid;gap:22px}
footer b{color:var(--tx)}
footer a:hover{color:var(--tx)}
.by{font-size:13px}
.fab{position:fixed;right:16px;bottom:18px;z-index:6;display:inline-flex;align-items:center;gap:8px;background:var(--ok);color:#06210F;border-radius:999px;padding:13px 18px;font:600 16px/1 Barlow;box-shadow:0 10px 26px rgba(0,0,0,.45)}
@media (min-width:760px){
  nav.links{display:flex}
  .hero{padding-top:70px}
  .hgrid{display:grid;grid-template-columns:1.3fr 1fr;gap:48px;align-items:center;padding-bottom:56px}
  .hgrid .chips{margin-bottom:0}
  h1{font-size:88px}
  .hero .g{width:560px;height:560px;right:-140px;top:-40px}
  .info{display:block;background:var(--s1);border:1px solid var(--ln);border-radius:20px;padding:24px;position:relative}
  .info h3{font-size:22px;font-weight:700;margin-bottom:14px}
  .info .row{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--ln);color:#D2D5DA}
  .info .row svg{flex:none;color:var(--ac);margin-top:3px}
  .info .btn{width:100%;margin-top:14px}
  .marcas{grid-template-columns:repeat(4,1fr)}
  .marca{height:120px;font-size:38px}
  .grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  .steps{grid-template-columns:repeat(3,1fr)}
  .fotos{grid-template-columns:repeat(3,1fr)}
  .cols{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}
  .hh{margin-top:0}
  .cta{grid-template-columns:1fr auto;align-items:center;padding:40px}
  .cta .btn{justify-self:end}
  footer .fg{grid-template-columns:2fr 1fr 1fr}
  .fab{right:24px;bottom:24px}
}
</style>
</head>
<body>
${D.vistaPrevia ? '<div class="prev">Vista previa hecha por Tu Web Ya · Los servicios, el horario y las fotos están por confirmar</div>' : ''}
<header><div class="wrap">
  <a class="brand" href="#inicio" aria-label="${esc(nombreCompleto)}, ir al inicio"><span class="mk">${wrench()}</span><span class="bn"><b>${esc(D.nombre)}</b><small>${esc(D.nombre2)}</small></span></a>
  <nav class="links" aria-label="Secciones"><a href="#marcas">Marcas</a><a href="#servicios">Servicios</a><a href="#cita">Pedir cita</a><a href="#ubicacion">Ubicación</a></nav>
  <a class="call" href="tel:${tel(D.telefono)}">${telIcon}Llamar</a>
</div></header>

<main id="inicio">
<div class="hero"><svg class="g" viewBox="0 0 200 200" aria-hidden="true"><path d="${gear(100, 100, 98, 80, 12)}" fill="#fff"/><circle cx="100" cy="100" r="34" fill="#0F1115"/></svg>
<div class="wrap"><div class="hgrid">
  <div>
    <span class="eyebrow">${esc(D.eslogan)}</span>
    <h1>Su vehículo, en <span>buenas manos</span></h1>
    <p class="lead">${esc(D.descripcion)} Escríbanos y le damos su presupuesto.</p>
    <div class="btns"><a class="btn wa" href="#cita">${waIcon}Pedir cita</a><a class="btn ln" href="#servicios">Ver servicios</a></div>
    <div class="chips">${D.marcas.map(m => `<span>${esc(m)}</span>`).join('')}<span>Mecánica en general</span></div>
  </div>
  <aside class="info" aria-label="Datos de contacto">
    <h3>Visítenos o escríbanos</h3>
    <div class="row">${pinIcon}<span>${esc(D.talleres[0].direccion)}</span></div>
    <div class="row">${telIcon}<a href="tel:${tel(D.telefono)}">${esc(D.telefono)}</a></div>
    <div class="row"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span id="hoyInfo">${esc(D.horario[0][0])}: ${esc(D.horario[0][1])}</span></div>
    <a class="btn wa" href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener">${waIcon}Escribir por WhatsApp</a>
  </aside>
</div></div><div class="stripe"></div></div>

<section id="marcas"><div class="wrap">
  <h2>Especialistas en</h2>
  <div class="marcas">${D.marcas.map(m => `<div class="marca">${esc(m)}</div>`).join('')}</div>
  <p class="nota">Y <b>mecánica en general</b> para todo tipo de vehículo.</p>
</div></section>

<section id="servicios" class="alt"><div class="wrap">
  <h2>Servicios</h2>
  <p class="sub">Lo que hacemos por su vehículo. ¿No ve lo que necesita? Escríbanos.</p>
  <div class="grid">
    ${D.servicios.map(([k, t, d]) => `<div class="card"><div class="i">${ICON[k] || ICON.goma}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n    ')}
  </div>
</div></section>

${D.fotos.length ? `<section id="fotos"><div class="wrap">
  <h2>Nuestro taller</h2>
  <div class="fotos">${D.fotos.map(([f, alt]) => `<figure><img src="fotos/${esc(f)}" alt="${esc(alt)}" loading="lazy"></figure>`).join('')}</div>
</div></section>` : ''}

<section><div class="wrap">
  <h2>Así trabajamos</h2>
  <div class="steps">
    <div>Nos escribe o nos visita en el taller.</div>
    <div>Revisamos su vehículo y le damos el presupuesto antes de empezar.</div>
    <div>Lo reparamos y le avisamos cuando esté listo.</div>
  </div>
</div></section>

<section id="cita" class="alt"><div class="wrap cols">
  <div><h2>Pida su cita</h2><p class="sub">Llene esto y le llega directo a nuestro WhatsApp. Le confirmamos el día y la hora.</p></div>
  <form id="f" novalidate>
    <label>Su nombre<input id="nombre" autocomplete="name" placeholder="Ej.: Juan Pérez" required></label>
    <div class="two">
      <label>Marca<select id="marca">${D.marcas.map(m => `<option>${esc(m)}</option>`).join('')}<option>Otra</option></select></label>
      <label>Modelo y año<input id="modelo" placeholder="Ej.: Tucson 2018" required></label>
    </div>
    <div class="two">
      <label>Servicio<select id="servicio">${D.servicios.map(s => `<option>${esc(s[1])}</option>`).join('')}<option>Otro</option></select></label>
      <label>Día<select id="dia"><option>Lunes</option><option>Martes</option><option>Miércoles</option><option>Jueves</option><option>Viernes</option><option>Sábado</option></select></label>
    </div>
    ${unTaller ? '' : `<label>Taller<select id="taller">${D.talleres.map((t, i) => `<option value="${i}">${esc(t.nombre)}</option>`).join('')}</select></label>`}
    <label>¿Qué le pasa al vehículo? <span class="op">(opcional)</span><textarea id="nota" placeholder="Ej.: hace ruido al frenar"></textarea></label>
    <p class="err" id="err" role="alert"></p>
    <button class="btn wa" type="submit">${waIcon}Enviar por WhatsApp</button>
  </form>
</div></section>

<section id="ubicacion"><div class="wrap cols">
  <div>
    <h2>${unTaller ? 'Dónde estamos' : 'Nuestros talleres'}</h2>
    ${D.talleres.map(t => `<div class="taller">${unTaller ? '' : `<h3>${esc(t.nombre)}</h3>`}
      <div class="map" role="img" aria-label="Ilustración de mapa">${mapSvg}<div class="pin"><b>JHONATAN</b><i></i></div></div>
      <div class="addr"><p>${pinIcon}${esc(t.direccion)}</p><a class="btn ln" target="_blank" rel="noopener" href="${maps(t)}">Cómo llegar</a></div>
    </div>`).join('\n    ')}
  </div>
  <div>
    <h2 class="hh">Horario</h2>
    <div class="hours" id="horario">
      ${D.horario.map(([d, h]) => `<div><b>${esc(d)}</b><span>${esc(h)}</span></div>`).join('\n      ')}
    </div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <div class="cta"><div><h2>¿Su vehículo necesita revisión?</h2><p>Escríbanos ahora y le damos su presupuesto.</p></div>
  <a class="btn" href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener">${waIcon}Escribir por WhatsApp</a></div>
</div></section>
</main>

<footer><div class="wrap fg">
  <div><b>${esc(nombreCompleto)}</b><br>${esc(D.eslogan)}.</div>
  <div>${D.talleres.map(t => esc(t.direccion)).join('<br>')}<br><a href="tel:${tel(D.telefono)}">${esc(D.telefono)}</a></div>
  <div class="by">© <span id="y">${new Date().getFullYear()}</span> ${esc(D.nombre)}<br>Página hecha por <a href="https://erimardoh-alt.github.io/TuWebYa/" target="_blank" rel="noopener"><b>Tu Web Ya</b></a></div>
</div></footer>
<a class="fab" id="fab" href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${waIcon}Escríbanos</a>

<script>
(function () {
  var T = ${JSON.stringify(D.talleres.map(t => t.whatsapp))};
  var f = document.getElementById('f');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var err = document.getElementById('err');
    if (!v('nombre') || !v('modelo')) { err.textContent = 'Escriba su nombre y el modelo del vehículo para pedir la cita.'; return; }
    err.textContent = '';
    var msg = 'Hola, quiero pedir una cita.\\nNombre: ' + v('nombre') + '\\nVehículo: ' + v('marca') + ' ' + v('modelo') +
              '\\nServicio: ' + v('servicio') + '\\nDía: ' + v('dia') + (v('nota') ? '\\nDetalle: ' + v('nota') : '');
    var n = T[v('taller') ? +v('taller') : 0];
    window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
  // Marca el día de hoy en el horario
  var d = new Date().getDay(), fila = d === 0 ? 2 : d === 6 ? 1 : 0;
  var filas = document.querySelectorAll('#horario > div');
  if (filas.length === 3 && filas[fila]) {
    filas[fila].className = 'hoy';
    var info = document.getElementById('hoyInfo');
    if (info) info.textContent = 'Hoy: ' + filas[fila].querySelector('span').textContent;
  }
})();
</script>
</body>
</html>
`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#E5412F"/><g transform="translate(12 12) scale(1.67)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${wrench(24).replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(OUT + 'index.html', html);
fs.writeFileSync(OUT + 'favicon.svg', favicon);
console.log('Página escrita en', OUT, Math.round(html.length / 1024) + ' KB');
