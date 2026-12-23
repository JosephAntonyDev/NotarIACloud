// ============================================================
// Guilloché: el tejido de líneas finas de los folios notariales.
// Un sello es una sola curva cerrada, repetida y girada. Los
// parámetros salen de la semilla (número + estado), así que cada
// notaría obtiene siempre el mismo dibujo y ninguno se repite.
// ============================================================
import { TRAZO_N } from './logo';

export interface Curva {
  radio: number;
  ondaA: number; // lóbulos principales (entero, para que cierre)
  ondaB: number; // rizo secundario (entero)
  ampA: number;
  ampB: number;
  fase?: number;
}

export function radioEn(c: Curva, t: number) {
  return c.radio + c.ampA * Math.sin(c.ondaA * t) + c.ampB * Math.sin(c.ondaB * t + (c.fase ?? 0));
}

export function trazoCurva(c: Curva, cx = 0, cy = 0, puntos = 260) {
  let d = '';
  for (let i = 0; i < puntos; i++) {
    const t = (i / puntos) * Math.PI * 2;
    const r = radioEn(c, t);
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
  }
  return d + 'Z';
}

function semillaDe(texto: string) {
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const escapar = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Contenido interno de un <svg viewBox="0 0 240 240">. */
export function sello(id: string, leyenda: string, semilla: string) {
  const azar = semillaDe(semilla);
  const entero = (a: number, b: number) => a + Math.floor(azar() * (b - a + 1));

  const hilos = entero(20, 32);
  const banda = (n: number, c: Curva, k: number) => {
    const usos = Array.from({ length: k - 1 }, (_, i) =>
      `<use href="#${id}-${n}" transform="rotate(${(((i + 1) * 360) / k).toFixed(2)} 120 120)"/>`).join('');
    return `<g stroke-width=".55"><path id="${id}-${n}" d="${trazoCurva(c, 120, 120)}"/>${usos}</g>`;
  };

  const ondaA = entero(3, 8);
  const fuera: Curva = { radio: 64, ondaA, ondaB: entero(11, 23), ampA: 9 + azar() * 6, ampB: 3 + azar() * 4 };
  const dentro: Curva = { radio: 41, ondaA: entero(2, 5), ondaB: entero(7, 13), ampA: 3 + azar() * 3, ampB: 1.5 + azar() * 1.5 };

  return `
<g fill="none" stroke="currentColor">
  <circle cx="120" cy="120" r="117" stroke-width="2.4"/>
  <circle cx="120" cy="120" r="112.5" stroke-width=".7"/>
  <circle cx="120" cy="120" r="88" stroke-width=".7"/>
  ${banda(1, fuera, hilos)}
  ${banda(2, dentro, 12)}
</g>
<path id="${id}-aro" d="M120 25.500a94.500 94.500 0 1 1-.01 0" fill="none"/>
<text fill="currentColor" font-size="15.5" font-weight="500"><textPath href="#${id}-aro" textLength="588">${escapar(leyenda)}</textPath></text>
<circle cx="120" cy="120" r="31" fill="var(--sello-centro, #fff)"/>
<circle cx="120" cy="120" r="31" fill="none" stroke="currentColor" stroke-width="1"/>
<path transform="translate(98.500 98.500) scale(.67)" d="${TRAZO_N}" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>`;
}
