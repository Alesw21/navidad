const participantes = {
    1: { nombre: "Roxana", amigo: "Cinthia" },
    2: { nombre: "Fiorella", amigo: "Alexander" },
    3: { nombre: "Jhonatan", amigo: "José" },
    4: { nombre: "José", amigo: "Heydi" },
    5: { nombre: "Adrian", amigo: "Mariela" },
    6: { nombre: "María", amigo: "Manuela" },
    7: { nombre: "Luis", amigo: "Fiorella" },
    8: { nombre: "Katherin", amigo: "Oscar" },
    9: { nombre: "Alexander", amigo: "María" },
    10: { nombre: "Roberto", amigo: "Robert David" },
    11: { nombre: "Mariela", amigo: "Jhonatan" },
    12: { nombre: "Heydi", amigo: "Roxana" },
    13: { nombre: "Oscar", amigo: "Adrian" },
    14: { nombre: "Lucas", amigo: "Roberto" },
    15: { nombre: "Cinthia", amigo: "Karina" },
    16: { nombre: "Karina", amigo: "Katherin" },
    17: { nombre: "Manuela", amigo: "Lucas" },
    18: { nombre: "David", amigo: "Luis" },
    19: { nombre: "Robert David", amigo: "David" }
};
const ADMIN_KEY = 'amigosecreto2025';

function getQuery() { const q = {};
    location.search.substring(1).split('&').forEach(p => { if (!p) return; const [k, v] = p.split('=');
        q[decodeURIComponent(k)] = decodeURIComponent(v || '') }); return q; }

function showResultHtml(nombre, amigo) { const out = document.getElementById('output');
    out.innerHTML = `<div class="greeting">Hola <span class="name">${nombre}</span>!</div><div class="target">Te ha tocado regalar a<br><span style="font-size:32px">${amigo}</span></div><div class="note">(Mantén el secreto 🕵️‍♂️ — si es por un hijo, muestra el resultado en voz baja)</div>`; }

function showAdminTable() { const out = document.getElementById('output'); let html = '<h3 style="margin-top:0;color:var(--accent2)">Lista completa (ADMIN)</h3>';
    html += '<table style="width:100%;border-collapse:collapse;color:#fff;font-size:14px">';
    html += '<thead><tr><th style="text-align:left;padding:6px 0">ID</th><th style="text-align:left;padding:6px 0">Participante</th><th style="text-align:left;padding:6px 0">Le regala a</th></tr></thead><tbody>'; for (const id in participantes) { html += `<tr><td style="padding:6px 0">${id}</td><td style="padding:6px 0">${participantes[id].nombre}</td><td style="padding:6px 0">${participantes[id].amigo}</td></tr>`; }
    html += '</tbody></table>';
    out.innerHTML = html; }
(function() { const q = getQuery(); if (q.admin === '1' && q.key === ADMIN_KEY) { showAdminTable(); return; } const id = q.id ? Number(q.id) : null; if (!id || !participantes[id]) { document.getElementById('output').innerHTML = `<div style="text-align:center;padding:8px">No se encontró tu enlace o ID inválido.<br>Por favor revisa el enlace que te enviaron.<br><br>Ejemplo: <code>?id=7</code></div>`; return; } const p = participantes[id];
    showResultHtml(p.nombre, p.amigo); })();