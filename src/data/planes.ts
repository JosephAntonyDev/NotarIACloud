// Precios en MXN, sin IVA.
export const planes = [
  { nombre: 'Esencial', para: 'Hasta 5 usuarios, 1 oficina', mensual: 3499, instalacion: 35000 },
  { nombre: 'Profesional', para: 'Hasta 20 usuarios, 2 oficinas', mensual: 6499, instalacion: 55000 },
  { nombre: 'Enterprise', para: 'Usuarios y oficinas sin límite', mensual: 12999, instalacion: null },
] as const;

type Valor = string | boolean;
export const conceptos: [string, Valor, Valor, Valor][] = [
  ['Expedientes', 'Sin límite', 'Sin límite', 'Sin límite'],
  ['Comentarios en vivo', true, true, true],
  ['Catálogo de actos', 'Estándar', 'A su medida', 'A su medida'],
  ['Respaldos', 'Semanales', 'Diarios', 'Cada 6 horas'],
  ['Soporte', 'Correo', 'WhatsApp', '24/7'],
  ['Tablero, bitácora y avisos', false, true, true],
  ['Conexión con SAT y RPP', false, false, true],
  ['Capacitación continua', false, false, true],
];

export const pesos = (n: number) => `$${n.toLocaleString('es-MX')}`;
