/**
 * Motor de Cálculo de Reembolso Federal IRS 2027 (Año Fiscal 2026)
 * Basado en parámetros proyectados/oficiales del IRS (Rev. Proc. 2025-32 y reglas vigentes).
 * Uso informativo y educativo; consulte siempre irs.gov/es antes de presentar su Formulario 1040.
 */

export type EstadoCivil =
  | 'soltero'
  | 'casado_conjunto'
  | 'cabeza_familia'
  | 'casado_separado';

export type TipoIdentificacion = 'ssn' | 'itin';

export interface EntradaReembolso2027 {
  estadoCivil: EstadoCivil;
  ingresoBruto: number; // Salario bruto W-2 (Casilla 1 + pre-tax) o ingreso anual
  impuestoRetenido: number; // Impuesto federal retenido (Casilla 2 del W-2)
  hijosMenores17: number; // Hijos calificables menores de 17 años (CTC / ACTC)
  otrosDependientes: number; // Otros dependientes ($500 ODC, ej. mayores de 17 o padres)
  horasExtrasPropinas: number; // Prima de horas extras y propinas calificadas
  aportesRetiroHsa: number; // Aportes 401(k), IRA tradicional o HSA deducibles
  tipoId: TipoIdentificacion; // SSN vs ITIN para elegibilidad de CTC/EITC
}

export interface PasoCascada {
  concepto: string;
  detalle: string;
  monto: number;
  tipo: 'base' | 'resta' | 'suma' | 'resultado';
}

export interface ResultadoReembolso2027 {
  estadoCivil: EstadoCivil;
  etiquetaEstado: string;
  ingresoBruto: number;
  aportesRetiroHsa: number;
  agi: number;
  deduccionEstandar: number;
  deduccionHorasExtras: number;
  ingresoGravable: number;
  impuestoAntesCreditos: number;
  tasaMarginal: number;
  tasaEfectiva: number;
  ctcTotal: number;
  ctcNoReembolsable: number;
  actcReembolsable: number;
  odcNoReembolsable: number;
  eitcReembolsable: number;
  impuestoNetoDespuesCreditos: number;
  impuestoRetenido: number;
  reembolsoEstimado: number; // Positivo = reembolso; Negativo = saldo a pagar
  aplicaLeyPath: boolean;
  fechaEstimadaDeposito: string;
  notaItin: string;
  cascada: PasoCascada[];
}

export const ETIQUETAS_ESTADO: Record<EstadoCivil, string> = {
  soltero: 'Soltero',
  casado_conjunto: 'Casado Declarando en Conjunto',
  cabeza_familia: 'Cabeza de Familia',
  casado_separado: 'Casado por Separado',
};

export const DEDUCCION_ESTANDAR_2027: Record<EstadoCivil, number> = {
  soltero: 16100,
  casado_conjunto: 32200,
  cabeza_familia: 24150,
  casado_separado: 16100,
};

export interface TramoIRS {
  tasa: number;
  hasta: number;
}

export const TRAMOS_IRS_2027: Record<EstadoCivil, TramoIRS[]> = {
  soltero: [
    { tasa: 0.10, hasta: 12400 },
    { tasa: 0.12, hasta: 50400 },
    { tasa: 0.22, hasta: 105700 },
    { tasa: 0.24, hasta: 201775 },
    { tasa: 0.32, hasta: 256225 },
    { tasa: 0.35, hasta: 640600 },
    { tasa: 0.37, hasta: Infinity },
  ],
  casado_conjunto: [
    { tasa: 0.10, hasta: 24800 },
    { tasa: 0.12, hasta: 100800 },
    { tasa: 0.22, hasta: 211400 },
    { tasa: 0.24, hasta: 403550 },
    { tasa: 0.32, hasta: 512450 },
    { tasa: 0.35, hasta: 768700 },
    { tasa: 0.37, hasta: Infinity },
  ],
  cabeza_familia: [
    { tasa: 0.10, hasta: 17700 },
    { tasa: 0.12, hasta: 67450 },
    { tasa: 0.22, hasta: 105700 },
    { tasa: 0.24, hasta: 201750 },
    { tasa: 0.32, hasta: 256200 },
    { tasa: 0.35, hasta: 640600 },
    { tasa: 0.37, hasta: Infinity },
  ],
  casado_separado: [
    { tasa: 0.10, hasta: 12400 },
    { tasa: 0.12, hasta: 50400 },
    { tasa: 0.22, hasta: 105700 },
    { tasa: 0.24, hasta: 201775 },
    { tasa: 0.32, hasta: 256225 },
    { tasa: 0.35, hasta: 384350 },
    { tasa: 0.37, hasta: Infinity },
  ],
};

// Parámetros EITC 2026 (Declaración 2027)
const EITC_PARAMS = [
  // 0 hijos
  { maxCredito: 664, tasaEntrada: 0.0765, inicioReduccionSoltero: 10860, inicioReduccionCasado: 18090, tasaSalida: 0.0765, limiteSoltero: 19590, limiteCasado: 26820 },
  // 1 hijo
  { maxCredito: 4427, tasaEntrada: 0.34, inicioReduccionSoltero: 23890, inicioReduccionCasado: 31160, tasaSalida: 0.1598, limiteSoltero: 51593, limiteCasado: 58863 },
  // 2 hijos
  { maxCredito: 7316, tasaEntrada: 0.40, inicioReduccionSoltero: 23890, inicioReduccionCasado: 31160, tasaSalida: 0.2106, limiteSoltero: 58629, limiteCasado: 65899 },
  // 3+ hijos
  { maxCredito: 8231, tasaEntrada: 0.45, inicioReduccionSoltero: 23890, inicioReduccionCasado: 31160, tasaSalida: 0.2106, limiteSoltero: 62974, limiteCasado: 70224 },
];

export function calcularImpuestoPorTramos(
  ingresoGravable: number,
  estadoCivil: EstadoCivil
): { impuesto: number; tasaMarginal: number } {
  if (ingresoGravable <= 0) return { impuesto: 0, tasaMarginal: 0.10 };
  const tramos = TRAMOS_IRS_2027[estadoCivil] || TRAMOS_IRS_2027.soltero;
  let impuesto = 0;
  let pisoAnterior = 0;
  let tasaMarginal = 0.10;

  for (const tramo of tramos) {
    if (ingresoGravable > pisoAnterior) {
      const montoEnTramo = Math.min(ingresoGravable, tramo.hasta) - pisoAnterior;
      impuesto += montoEnTramo * tramo.tasa;
      tasaMarginal = tramo.tasa;
      pisoAnterior = tramo.hasta;
    } else {
      break;
    }
  }
  return { impuesto: Math.round(impuesto), tasaMarginal };
}

export function calcularEitc2027(
  ingresoGanado: number,
  agi: number,
  estadoCivil: EstadoCivil,
  hijosCalificados: number,
  tipoId: TipoIdentificacion
): number {
  if (tipoId === 'itin' || estadoCivil === 'casado_separado' || ingresoGanado <= 0) {
    return 0;
  }
  const idx = Math.min(3, Math.max(0, Math.floor(hijosCalificados)));
  const p = EITC_PARAMS[idx];
  const esCasado = estadoCivil === 'casado_conjunto';
  const limite = esCasado ? p.limiteCasado : p.limiteSoltero;
  const inicioReduccion = esCasado ? p.inicioReduccionCasado : p.inicioReduccionSoltero;

  const basePrueba = Math.max(ingresoGanado, agi);
  if (basePrueba >= limite) return 0;

  const creditoFaseEntrada = Math.min(p.maxCredito, ingresoGanado * p.tasaEntrada);
  if (basePrueba <= inicioReduccion) {
    return Math.round(creditoFaseEntrada);
  }
  const reduccion = (basePrueba - inicioReduccion) * p.tasaSalida;
  return Math.max(0, Math.round(creditoFaseEntrada - reduccion));
}

export function calcularReembolsoIRS2027(entrada: EntradaReembolso2027): ResultadoReembolso2027 {
  const estadoCivil: EstadoCivil = ETIQUETAS_ESTADO[entrada.estadoCivil]
    ? entrada.estadoCivil
    : 'soltero';
  const ingresoBruto = Math.max(0, Math.min(1000000, Number(entrada.ingresoBruto) || 0));
  const impuestoRetenido = Math.max(0, Math.min(400000, Number(entrada.impuestoRetenido) || 0));
  const hijosMenores17 = Math.max(0, Math.min(8, Math.floor(Number(entrada.hijosMenores17) || 0)));
  const otrosDependientes = Math.max(0, Math.min(8, Math.floor(Number(entrada.otrosDependientes) || 0)));
  const horasExtrasPropinas = Math.max(0, Math.min(50000, Number(entrada.horasExtrasPropinas) || 0));
  const aportesRetiroHsa = Math.max(0, Math.min(35000, Number(entrada.aportesRetiroHsa) || 0));
  const tipoId: TipoIdentificacion = entrada.tipoId === 'itin' ? 'itin' : 'ssn';

  // 1. AGI
  const agi = Math.max(0, ingresoBruto - aportesRetiroHsa);

  // 2. Deducción Estándar 2026 (Declaración 2027)
  const deduccionEstandar = DEDUCCION_ESTANDAR_2027[estadoCivil];

  // 3. Deducción de Horas Extras y Propinas (tope $12,500 / $25,000 MFJ, phase-out sobre $150k/$300k)
  const topeExtras = estadoCivil === 'casado_conjunto' ? 25000 : 12500;
  const umbralExtras = estadoCivil === 'casado_conjunto' ? 300000 : 150000;
  let deduccionHorasExtras = Math.min(horasExtrasPropinas, topeExtras);
  if (estadoCivil === 'casado_separado') {
    deduccionHorasExtras = 0;
  } else if (agi > umbralExtras) {
    const exceso = agi - umbralExtras;
    const recorte = Math.floor(exceso / 1000) * 100;
    deduccionHorasExtras = Math.max(0, deduccionHorasExtras - recorte);
  }
  deduccionHorasExtras = Math.round(deduccionHorasExtras);

  // 4. Ingreso Gravable
  const ingresoGravable = Math.max(0, agi - deduccionEstandar - deduccionHorasExtras);

  // 5. Impuesto Federal antes de créditos
  const { impuesto: impuestoAntesCreditos, tasaMarginal } = calcularImpuestoPorTramos(
    ingresoGravable,
    estadoCivil
  );

  // 6. Crédito Tributario por Hijos ($2,200 por hijo con SSN; si ITIN, pasa a ODC $500)
  const hijosConCtc = tipoId === 'ssn' ? hijosMenores17 : 0;
  const dependientesOdc = tipoId === 'ssn' ? otrosDependientes : otrosDependientes + hijosMenores17;

  const umbralCtc = estadoCivil === 'casado_conjunto' ? 400000 : 200000;
  const reduccionCtc = agi > umbralCtc ? Math.ceil((agi - umbralCtc) / 1000) * 50 : 0;

  const ctcBruto = hijosConCtc * 2200;
  const odcBruto = dependientesOdc * 500;
  const totalFamiliaBruto = ctcBruto + odcBruto;
  const totalFamiliaAjustado = Math.max(0, totalFamiliaBruto - reduccionCtc);

  // Asignar primero al CTC y luego al ODC
  const ctcTotal = Math.min(ctcBruto, totalFamiliaAjustado);
  const odcDisponible = Math.max(0, totalFamiliaAjustado - ctcTotal);

  // Créditos no reembolsables reducen impuesto hasta $0
  const odcNoReembolsable = Math.min(impuestoAntesCreditos, odcDisponible);
  const impuestoRestanteTrasOdc = Math.max(0, impuestoAntesCreditos - odcNoReembolsable);
  const ctcNoReembolsable = Math.min(impuestoRestanteTrasOdc, ctcTotal);
  const impuestoNetoDespuesCreditos = Math.max(0, impuestoRestanteTrasOdc - ctcNoReembolsable);

  // ACTC reembolsable: hasta $1,700 por hijo con SSN, limitado al 15% del ingreso ganado sobre $2,500
  const ctcSinUsar = Math.max(0, ctcTotal - ctcNoReembolsable);
  const limiteActcPorIngreso = Math.max(0, Math.round((ingresoBruto - 2500) * 0.15));
  const actcReembolsable =
    hijosConCtc > 0 ? Math.min(ctcSinUsar, hijosConCtc * 1700, limiteActcPorIngreso) : 0;

  // 7. EITC 2027
  const eitcReembolsable = calcularEitc2027(
    ingresoBruto,
    agi,
    estadoCivil,
    hijosConCtc,
    tipoId
  );

  // 8. Reembolso final
  const reembolsoEstimado = Math.round(
    impuestoRetenido + actcReembolsable + eitcReembolsable - impuestoNetoDespuesCreditos
  );

  const tasaEfectiva =
    ingresoBruto > 0 ? Number(((impuestoNetoDespuesCreditos / ingresoBruto) * 100).toFixed(1)) : 0;

  const aplicaLeyPath = actcReembolsable > 0 || eitcReembolsable > 0;
  const fechaEstimadaDeposito = aplicaLeyPath
    ? '26 de febrero – 3 de marzo de 2027 (Retención Ley PATH)'
    : '10 a 21 días calendario tras aceptación electrónica (e-file)';

  const notaItin =
    tipoId === 'itin'
      ? 'Modo ITIN activo: los dependientes sin SSN no califican para el CTC de $2,200 ni EITC, pero sí para el Crédito por Otros Dependientes (ODC) de $500 no reembolsable.'
      : 'Modo SSN válido: elegible para CTC ($2,200/hijo), ACTC reembolsable (hasta $1,700/hijo) y EITC si cumples los límites de ingreso.';

  const cascada: PasoCascada[] = [
    {
      concepto: 'Ingreso Bruto Anual (W-2)',
      detalle: 'Salario total antes de deducciones',
      monto: ingresoBruto,
      tipo: 'base',
    },
    {
      concepto: 'Aportes 401(k) / HSA',
      detalle: 'Reduce tu Ingreso Bruto Ajustado (AGI)',
      monto: -aportesRetiroHsa,
      tipo: 'resta',
    },
    {
      concepto: 'Deducción Estándar IRS 2027',
      detalle: `Monto base para ${ETIQUETAS_ESTADO[estadoCivil]}`,
      monto: -deduccionEstandar,
      tipo: 'resta',
    },
  ];

  if (deduccionHorasExtras > 0) {
    cascada.push({
      concepto: 'Deducción Horas Extras / Propinas',
      detalle: 'Beneficio adicional sobre horas extras y propinas calificadas',
      monto: -deduccionHorasExtras,
      tipo: 'resta',
    });
  }

  cascada.push(
    {
      concepto: 'Impuesto Federal Base (Tramos 2027)',
      detalle: `Tasa marginal ${(tasaMarginal * 100).toFixed(0)}% sobre $${ingresoGravable.toLocaleString('en-US')} gravables`,
      monto: -impuestoAntesCreditos,
      tipo: 'resta',
    },
    {
      concepto: 'Créditos No Reembolsables (CTC + ODC)',
      detalle: `CTC aplicado $${ctcNoReembolsable.toLocaleString('en-US')} + ODC $${odcNoReembolsable.toLocaleString('en-US')}`,
      monto: ctcNoReembolsable + odcNoReembolsable,
      tipo: 'suma',
    },
    {
      concepto: 'Créditos Reembolsables (ACTC + EITC)',
      detalle: `ACTC $${actcReembolsable.toLocaleString('en-US')} + EITC $${eitcReembolsable.toLocaleString('en-US')}`,
      monto: actcReembolsable + eitcReembolsable,
      tipo: 'suma',
    },
    {
      concepto: 'Impuesto Federal Retenido (W-2 Casilla 2)',
      detalle: 'Pagos ya retenidos de tus cheques durante el año',
      monto: impuestoRetenido,
      tipo: 'suma',
    },
    {
      concepto: reembolsoEstimado >= 0 ? 'Reembolso Federal Estimado 2027' : 'Saldo Estimado a Pagar al IRS',
      detalle: aplicaLeyPath ? 'Sujeto a liberación Ley PATH a mediados de febrero' : 'Elegible para depósito directo estándar (e-file)',
      monto: reembolsoEstimado,
      tipo: 'resultado',
    }
  );

  return {
    estadoCivil,
    etiquetaEstado: ETIQUETAS_ESTADO[estadoCivil],
    ingresoBruto,
    aportesRetiroHsa,
    agi,
    deduccionEstandar,
    deduccionHorasExtras,
    ingresoGravable,
    impuestoAntesCreditos,
    tasaMarginal,
    tasaEfectiva,
    ctcTotal,
    ctcNoReembolsable,
    actcReembolsable,
    odcNoReembolsable,
    eitcReembolsable,
    impuestoNetoDespuesCreditos,
    impuestoRetenido,
    reembolsoEstimado,
    aplicaLeyPath,
    fechaEstimadaDeposito,
    notaItin,
    cascada,
  };
}

export function formatearUSD(valor: number, conSigno = false): string {
  const abs = Math.abs(Math.round(valor)).toLocaleString('en-US');
  if (valor < 0) return `-$${abs}`;
  if (conSigno && valor > 0) return `+$${abs}`;
  return `$${abs}`;
}
