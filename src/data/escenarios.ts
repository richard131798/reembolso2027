import {
  calcularReembolsoIRS2027,
  type EntradaReembolso2027,
  type ResultadoReembolso2027,
} from '../lib/irs-es-2027';

export interface EscenarioSpec {
  slug: string;
  titulo: string; // <= 54 chars
  h1: string;
  metaDesc: string; // 110..150 chars
  badge: string;
  resumenCorto: string;
  entrada: EntradaReembolso2027;
  respuestaDirecta: string;
  claves: string[];
  comparativa: {
    variante: string;
    ingreso: string;
    impuestoNeto: string;
    creditos: string;
    reembolso: string;
  }[];
  quienDebeRevisar: string;
  analisisProfundo: string[];
  erroresComunes: string[];
  faqs: { q: string; a: string }[];
  relacionados: string[];
}

export const ESCENARIOS: EscenarioSpec[] = [
  {
    slug: 'con-hijos',
    titulo: 'Reembolso IRS 2027 con Hijos: Cálculo $2,200',
    h1: 'Reembolso de Impuestos IRS 2027 con Hijos Menores de 17 Años',
    metaDesc: 'Ejemplo real de reembolso IRS 2027 con 2 hijos: Crédito por Hijos ($2,200), ACTC reembolsable ($1,700), EITC y retención Ley PATH.',
    badge: 'Familias con Hijos',
    resumenCorto: 'Familia casada con $64,000 de ingreso W-2 y 2 hijos con SSN: cómo se combinan CTC ($4,400), ACTC y retención Ley PATH.',
    entrada: {
      estadoCivil: 'casado_conjunto',
      ingresoBruto: 64000,
      impuestoRetenido: 3400,
      hijosMenores17: 2,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 2000,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Una pareja casada declarando en conjunto con $64,000 de ingreso W-2, $2,000 en 401(k), $3,400 retenidos y 2 hijos menores de 17 años con SSN obtiene un reembolso federal estimado de $4,561 en 2027. La clave es que el Crédito Tributario por Hijos ($2,200 por hijo, $4,400 en total) borra por completo el impuesto federal base de $3,096 y todavía libera $1,304 en crédito reembolsable ACTC más tu retención íntegra.',
    claves: [
      'Cada hijo menor de 17 años con Número de Seguro Social (SSN) válido aporta hasta $2,200 en Crédito Tributario por Hijos (CTC) para la temporada 2027.',
      'Si tu impuesto federal llega a $0 antes de agotar el crédito, la parte reembolsable (ACTC) devuelve hasta $1,700 por hijo sujeto a la fórmula del 15% sobre ingresos mayores a $2,500.',
      'Reclamar cualquier dólar de ACTC o EITC activa automáticamente la retención obligatoria de la Ley PATH hasta mediados de febrero de 2027.',
      'Los hijos que cumplieron 17 años antes del 31 de diciembre de 2026 ya no califican para $2,200, pero sí reciben el Crédito por Otros Dependientes (ODC) de $500 no reembolsable.',
    ],
    comparativa: [
      { variante: '1 hijo menor de 17 ($52,000 Casado)', ingreso: '$52,000', impuestoNeto: '$0', creditos: '$2,200 CTC + EITC', reembolso: '$4,250+' },
      { variante: '2 hijos menores de 17 ($64,000 Casado)', ingreso: '$64,000', impuestoNeto: '$0', creditos: '$4,400 CTC/ACTC', reembolso: '$4,561' },
      { variante: '3 hijos menores de 17 ($68,000 Casado)', ingreso: '$68,000', impuestoNeto: '$0', creditos: '$6,600 CTC/ACTC', reembolso: '$6,420+' },
      { variante: '2 hijos sin SSN (ITIN, $64,000 Casado)', ingreso: '$64,000', impuestoNeto: '$2,096', creditos: '$1,000 ODC', reembolso: '$1,304' },
    ],
    quienDebeRevisar:
      'Si tus hijos viven contigo menos de 6 meses del año o compartes custodia sin el Formulario 8332 firmado, no reclames el CTC en 2027 para evitar cartas CP75 del IRS y demoras de 60 a 120 días.',
    analisisProfundo: [
      'En la temporada fiscal 2027 (correspondiente al año tributario 2026), la deducción estándar para matrimonios que declaran en conjunto sube a $32,200. Al restar $2,000 de aportes pre-impuestos a 401(k) o HSA y la deducción estándar, el ingreso gravable baja de $64,000 a $29,800. De ese monto, los primeros $24,800 pagan 10% ($2,480) y los $5,000 restantes pagan 12% ($600), generando un impuesto federal bruto de $3,080 a $3,096 según redondeo de tablas.',
      'Aquí ocurre el salto que muchas familias subestiman: el Crédito Tributario por Hijos se aplica dólar por dólar contra el impuesto, no contra el ingreso. Con 2 hijos menores de 17 años, el crédito total asciende a $4,400. Primero se eliminan los $3,080 de impuesto federal (dejando tu deuda tributaria en $0) y el sobrante de $1,320 pasa a evaluarse bajo el Crédito Tributario Adicional por Hijos (ACTC). Como 15% de ($64,000 menos $2,500) supera ampliamente ese sobrante y está por debajo del tope de $3,400 ($1,700 por 2 hijos), recibes el sobrante completo en efectivo.',
      'A ese crédito reembolsable se le suma el 100% del impuesto federal retenido en la Casilla 2 de tus Formularios W-2 ($3,400 en este ejemplo). Por eso es tan importante revisar la Casilla 2 antes de enviar tu declaración electrónica: incluso un ajuste pequeño en tu Formulario W-4 durante el año define si recibes el dinero cada quincena o en un solo depósito en marzo.',
    ],
    erroresComunes: [
      'Confundir la edad límite: el hijo debe tener 16 años o menos al cierre del 31 de diciembre de 2026.',
      'Escribir un nombre o SSN con un dígito invertido respecto a la tarjeta oficial del Seguro Social, lo que provoca rechazo inmediato de e-file.',
      'Esperar el depósito el 10 de febrero cuando tu declaración incluye ACTC o EITC: la ley federal prohíbe al IRS liberar esos fondos antes de mediados de febrero.',
    ],
    faqs: [
      {
        q: '¿Cuánto da el IRS por cada hijo en 2027?',
        a: 'Hasta $2,200 por cada hijo calificable menor de 17 años con SSN válido para empleo. De ese total, hasta $1,700 por hijo puede ser reembolsable vía ACTC si tu impuesto federal llega a cero.',
      },
      {
        q: '¿Qué pasa si mis ingresos superan los $200,000 o $400,000?',
        a: 'El crédito comienza a reducirse en $50 por cada $1,000 de ingreso bruto ajustado (AGI) por encima de $200,000 (soltero o cabeza de familia) o $400,000 (casados en conjunto).',
      },
      {
        q: '¿Cuándo deposita el IRS el reembolso si tengo hijos?',
        a: 'Si solo usas la parte no reembolsable del CTC sin ACTC ni EITC, el depósito llega en 10 a 21 días tras e-file. Si recibes ACTC o EITC, la Ley PATH pospone el depósito directo al rango del 26 de febrero al 3 de marzo de 2027.',
      },
    ],
    relacionados: ['cabeza-de-familia', 'eitc-2027', 'itin-dependientes'],
  },
  {
    slug: 'horas-extras',
    titulo: 'Reembolso IRS 2027 Horas Extras y Propinas',
    h1: 'Cómo Afectan las Horas Extras y Propinas a tu Reembolso IRS 2027',
    metaDesc: 'Calcula cuánto aumenta tu reembolso IRS 2027 al deducir horas extras y propinas calificadas hasta $12,500 soltero o $25,000 casados.',
    badge: 'Horas Extras / Propinas',
    resumenCorto: 'Trabajador por hora con $58,000 totales incluyendo $9,000 en prima de horas extras y propinas reportadas: ahorro real en 2027.',
    entrada: {
      estadoCivil: 'soltero',
      ingresoBruto: 58000,
      impuestoRetenido: 5400,
      hijosMenores17: 0,
      otrosDependientes: 0,
      horasExtrasPropinas: 9000,
      aportesRetiroHsa: 1500,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Si ganas $58,000 anuales como soltero e incluyes $9,000 en prima de horas extras y propinas calificadas con $5,400 retenidos en tu W-2, la deducción adicional de $9,000 reduce tu impuesto federal en $1,080 adicionales y eleva tu reembolso estimado 2027 a $2,020. Esta deducción se suma a la deducción estándar de $16,100.',
    claves: [
      'La deducción especial de horas extras y propinas calificadas se aplica encima de la deducción estándar ($16,100 soltero / $32,200 casados), sin necesidad de detallar gastos.',
      'El tope anual estándar es de $12,500 para declarantes solteros o cabeza de familia y hasta $25,000 para matrimonios declarando en conjunto.',
      'La reducción gradual (phase-out) inicia a partir de $150,000 de AGI en declaración individual y $300,000 en declaración conjunta.',
      'Las nóminas suelen retener impuestos sobre horas extras a tasas más altas (22% en pagos suplementarios), lo que amplía todavía más tu reembolso al presentar el Formulario 1040.',
    ],
    comparativa: [
      { variante: 'Sin deducción de horas extras ($58k)', ingreso: '$58,000', impuestoNeto: '$4,460', creditos: '$0', reembolso: '$940' },
      { variante: 'Con $5,000 en horas extras/propinas', ingreso: '$58,000', impuestoNeto: '$3,860', creditos: '$0', reembolso: '$1,540' },
      { variante: 'Con $9,000 en horas extras/propinas', ingreso: '$58,000', impuestoNeto: '$3,380', creditos: '$0', reembolso: '$2,020' },
      { variante: 'Con $12,500 (tope soltero) en extras', ingreso: '$58,000', impuestoNeto: '$2,960', creditos: '$0', reembolso: '$2,440' },
    ],
    quienDebeRevisar:
      'Si declaras como Casado por Separado (MFS) o recibes propinas en efectivo no reportadas en tu W-2 o Formulario 4137, no podrás reclamar esta deducción y deberás conservar talones de pago detallados.',
    analisisProfundo: [
      'Miles de trabajadores en construcción, hospitales, almacenes, logística y restaurantes ven una retención federal agresiva cada vez que trabajan 50 o 60 horas por semana. Esto ocurre porque el software de nómina proyecta esa semana alta como si ganaras lo mismo las 52 semanas del año, saltándote temporalmente del tramo del 12% al tramo del 22%.',
      'Al cerrar el año fiscal 2026 y declarar en 2027, el cálculo se normaliza sobre tu ingreso real anual y, además, puedes restar la prima de horas extras y propinas calificadas directamente de tu base gravable. En nuestro caso base de $58,000 con $1,500 en 401(k), el AGI es $56,500. Al restar $16,100 de deducción estándar y $9,000 de horas extras calificadas, el ingreso gravable baja a $31,400.',
      'Ese recorte de $9,000 en el tramo marginal del 12% representa exactamente $1,080 menos de impuesto federal. Si tu ingreso te colocaba en el tramo del 22% (por ejemplo $75,000 soltero), esos mismos $9,000 de deducción ahorran $1,980 en impuesto federal directo. Recuerda que esta deducción reduce el impuesto federal sobre la renta (income tax), pero los impuestos FICA de Seguro Social (6.2%) y Medicare (1.45%) siguen aplicándose normalmente en tu cheque.',
    ],
    erroresComunes: [
      'Sumar todo el pago de la hora extra en lugar de la prima calificada o el monto reportado por tu empleador en el W-2.',
      'Olvidar que los impuestos FICA (7.65%) no se devuelven con esta deducción.',
      'No guardar los últimos talones de pago (pay stubs) de diciembre donde aparece el acumulado anual de Overtime y Tips.',
    ],
    faqs: [
      {
        q: '¿Debo detallar deducciones (Schedule A) para reclamar horas extras?',
        a: 'No. La deducción de horas extras y propinas calificadas se aplica de forma adicional a la deducción estándar de $16,100 (soltero) o $32,200 (casados).',
      },
      {
        q: '¿Cómo sé cuánto gané en horas extras durante el año?',
        a: 'Revisa tu último talón de pago de diciembre de 2026 en la columna YTD (Year-To-Date) bajo "Overtime" o "OT Premium" y verifica las casillas informativas de tu W-2.',
      },
      {
        q: '¿Las horas extras retrasan el depósito directo del IRS?',
        a: 'No activan la Ley PATH por sí solas. Si no reclamas ACTC ni EITC y presentas por e-file con depósito directo, el IRS procesa tu reembolso en el ciclo estándar de 10 a 21 días.',
      },
    ],
    relacionados: ['50k-soltero', '75k-soltero', '100k-casados'],
  },
  {
    slug: 'itin-dependientes',
    titulo: 'Reembolso IRS 2027 con ITIN y Dependientes',
    h1: 'Reembolso de Impuestos IRS 2027 con ITIN: Qué Créditos Aplican',
    metaDesc: 'Calcula tu reembolso IRS 2027 declarando con ITIN: deducción estándar, Crédito por Otros Dependientes ($500) y diferencia frente a SSN.',
    badge: 'Guía ITIN',
    resumenCorto: 'Contribuyente con ITIN e ingresos de $44,000 con 2 dependientes: qué créditos sí aplican ($500 ODC) y cuáles requieren SSN.',
    entrada: {
      estadoCivil: 'casado_conjunto',
      ingresoBruto: 44000,
      impuestoRetenido: 2200,
      hijosMenores17: 2,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 0,
      tipoId: 'itin',
    },
    respuestaDirecta:
      'Una familia con ITIN que gana $44,000 declarando en conjunto, con $2,200 retenidos y 2 dependientes sin SSN, obtiene un reembolso estimado de $2,020 en 2027. Aunque el ITIN excluye el CTC de $2,200 y el EITC, sí permite usar la deducción estándar completa de $32,200 y el Crédito por Otros Dependientes (ODC) de $500 por cada dependiente ($1,000 en total).',
    claves: [
      'Declarar con ITIN te da acceso completo a la deducción estándar 2027: $16,100 (soltero), $24,150 (cabeza de familia) o $32,200 (casados en conjunto).',
      'Los dependientes con ITIN califican para el Crédito por Otros Dependientes (ODC) de hasta $500 cada uno; es no reembolsable, es decir, reduce tu impuesto hasta $0.',
      'El EITC y el Crédito Tributario por Hijos ($2,200 / ACTC $1,700) exigen SSN válido para empleo emitido antes de la fecha límite de declaración.',
      'Si tu ITIN venció por no usarlo en 3 años consecutivos o por dígitos centrales expirados, debes renovarlo con el Formulario W-7 para no perder el ODC ni demorar el reembolso.',
    ],
    comparativa: [
      { variante: 'ITIN + 2 dependientes ITIN ($44k Casado)', ingreso: '$44,000', impuestoNeto: '$180', creditos: '$1,000 ODC', reembolso: '$2,020' },
      { variante: 'ITIN + 1 dependiente ITIN ($44k Casado)', ingreso: '$44,000', impuestoNeto: '$680', creditos: '$500 ODC', reembolso: '$1,520' },
      { variante: 'Padres ITIN + 2 hijos con SSN ($44k)*', ingreso: '$44,000', impuestoNeto: '$0', creditos: 'Revisar elegibilidad SSN', reembolso: 'Ver regla vigente' },
      { variante: 'ITIN Soltero sin dependientes ($36k)', ingreso: '$36,000', impuestoNeto: '$2,140', creditos: '$0', reembolso: 'Retenido - $2,140' },
    ],
    quienDebeRevisar:
      'Nunca pagues a un preparador informal que prometa conseguirte EITC con un ITIN: el sistema del IRS rechaza automáticamente esas declaraciones y puede imponer una sanción de 2 a 10 años sin créditos.',
    analisisProfundo: [
      'En 2027, los contribuyentes que declaran con Número de Identificación Personal del Contribuyente (ITIN) cumplen exactamente las mismas tablas de impuesto federal y la misma deducción estándar que quienes tienen SSN. Con $44,000 de ingreso en declaración conjunta, la deducción estándar de $32,200 deja un ingreso gravable de $11,800, completamente dentro del primer tramo del 10% ($1,180 de impuesto federal base).',
      'A esos $1,180 de impuesto se le aplica el Crédito por Otros Dependientes (ODC) de $500 por cada dependiente con ITIN que cumpla los requisitos de residencia y manutención. Con 2 dependientes ($1,000 en ODC), tu impuesto federal neto cae de $1,180 a solo $180. Como tu empleador retuvo $2,200 en tu W-2, el IRS te devuelve $2,020 por depósito directo o cheque.',
      'Un punto clave para ahorrar tiempo en 2027: si estás tramitando un ITIN nuevo o una renovación junto con tu Formulario 1040 mediante el Formulario W-7, esa primera declaración no puede enviarse por e-file estándar y debe tramitarse en papel o a través de un Agente Tramitador Certificado (CAA) autorizado en irs.gov/es, lo que suele tomar de 7 a 11 semanas.',
    ],
    erroresComunes: [
      'Enviar la declaración con un ITIN expirado sin adjuntar el Formulario W-7 de renovación.',
      'No conservar comprobantes de residencia y manutención (recibos escolares, médicos o de renta) de los dependientes.',
      'Creer que el ODC de $500 es reembolsable en efectivo si tu impuesto base ya era $0.',
    ],
    faqs: [
      {
        q: '¿Puedo recibir reembolso del IRS si declaro con ITIN?',
        a: 'Sí. Si te retuvieron más impuesto federal del que debes tras aplicar la deducción estándar y el crédito ODC de $500 por dependiente, el IRS te devuelve el excedente.',
      },
      {
        q: '¿Puedo reclamar el EITC con ITIN en 2027?',
        a: 'No. Tanto el declarante principal (y cónyuge en declaración conjunta) como los hijos reclamados deben tener SSN válido para empleo para calificar al EITC.',
      },
      {
        q: '¿Cuánto tarda el reembolso si presento con ITIN vigente?',
        a: 'Si tu ITIN ya está activo y presentas electrónicamente (e-file) con depósito directo, tarda los mismos 10 a 21 días que cualquier otra declaración estándar. Si incluyes renovación W-7, calcula 7 a 11 semanas.',
      },
    ],
    relacionados: ['con-hijos', 'cabeza-de-familia', '50k-soltero'],
  },
  {
    slug: '50k-soltero',
    titulo: 'Reembolso IRS 2027: Soltero con $50,000 W-2',
    h1: 'Cuánto Reembolso Recibe un Soltero que Gana $50,000 en 2027',
    metaDesc: 'Desglose exacto de impuestos IRS 2027 para soltero con $50,000 W-2: deducción estándar $16,100, tramos 10% y 12%, y reembolso estimado.',
    badge: 'Salario $50,000',
    resumenCorto: 'Soltero sin dependientes ganando $50,000 W-2 con $4,600 retenidos y $2,000 en 401(k): cascada completa tramo por tramo.',
    entrada: {
      estadoCivil: 'soltero',
      ingresoBruto: 50000,
      impuestoRetenido: 4600,
      hijosMenores17: 0,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 2000,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Un contribuyente soltero que gana $50,000 al año en 2026 (declarando en 2027), aporta $2,000 a su 401(k) y tiene $4,600 retenidos en la Casilla 2 del W-2 paga $3,580 de impuesto federal total (tasa efectiva de 7.2%) y recibe un reembolso estimado de $1,020.',
    claves: [
      'Con $50,000 brutos y $2,000 de 401(k), tu AGI es $48,000 y tras la deducción estándar de $16,100 tu ingreso gravable queda en $31,900.',
      'No pagas 12% sobre todo tu sueldo: los primeros $12,400 gravables pagan 10% ($1,240) y los $19,500 siguientes pagan 12% ($2,340).',
      'Tu tasa marginal es 12%, pero tu tasa federal efectiva real es apenas 7.2% sobre el salario bruto.',
      'Sin ACTC ni EITC, esta declaración califica para depósito directo rápido en 10 a 21 días desde finales de enero de 2027.',
    ],
    comparativa: [
      { variante: '$50k Soltero sin 401(k) ($4,600 retenido)', ingreso: '$50,000', impuestoNeto: '$3,820', creditos: '$0', reembolso: '$780' },
      { variante: '$50k Soltero + $2,000 401(k)', ingreso: '$50,000', impuestoNeto: '$3,580', creditos: '$0', reembolso: '$1,020' },
      { variante: '$50k Soltero + $4,000 Horas Extras', ingreso: '$50,000', impuestoNeto: '$3,100', creditos: '$0', reembolso: '$1,500' },
      { variante: '$50k Soltero con 1 hijo (Cabeza Familia)', ingreso: '$50,000', impuestoNeto: '$574', creditos: '$2,200 CTC', reembolso: '$4,026' },
    ],
    quienDebeRevisar:
      'Si tuviste 2 empleos simultáneos sumando $50,000 sin marcar la Casilla 2(c) del Formulario W-4, es probable que ambos empleadores hayan aplicado la deducción estándar por separado y te hayan retenido de menos.',
    analisisProfundo: [
      'El salario de $50,000 es uno de los escalones más frecuentes en Estados Unidos y demuestra por qué entender los tramos progresivos del IRS evita sorpresas. Al restar $2,000 de aportes pre-impuestos (401(k) o cuenta HSA) y los $16,100 de deducción estándar 2027, solo tributas sobre $31,900.',
      'Esa base gravable de $31,900 se divide en dos bloques: $12,400 al 10% ($1,240) y $19,500 al 12% ($2,340), sumando $3,580 de impuesto federal total. Si tu empleador retuvo $4,600 en la Casilla 2 del W-2 durante el año, el IRS te devuelve la diferencia exacta de $1,020.',
      'Si quieres aumentar tu reembolso sin cambiar de trabajo, cada $1,000 adicionales que aportes a una IRA Tradicional antes del 15 de abril de 2027 o a tu HSA te ahorran $120 directos de impuesto federal. Además, con $50,000 de AGI calificas para programas de declaración federal gratuita como IRS Free File o FreeTaxUSA ($0 federal).',
    ],
    erroresComunes: [
      'Pagar $80 a $150 en software de impuestos cuando una declaración W-2 simple de $50,000 se puede presentar por $0 federal.',
      'Olvidar reportar intereses bancarios (Formulario 1099-INT) de cuentas de ahorro de alto rendimiento.',
      'Confundir el impuesto federal con las retenciones de Seguro Social (6.2%) y Medicare (1.45%), que no forman parte del reembolso estándar.',
    ],
    faqs: [
      {
        q: '¿En qué tramo del IRS quedo si gano $50,000 como soltero en 2027?',
        a: 'Tu tramo marginal es el 12% (que cubre ingresos gravables de $12,401 hasta $50,400), pero tu tasa efectiva real ronda el 7.2% a 7.6%.',
      },
      {
        q: '¿Califico para el EITC si gano $50,000 y soy soltero sin hijos?',
        a: 'No. Para contribuyentes solteros sin hijos, el límite máximo de ingreso para el EITC 2027 es $19,590.',
      },
      {
        q: '¿Cuándo llega mi reembolso si declaro el 27 de enero de 2027?',
        a: 'Sin créditos retenidos por la Ley PATH y usando e-file con depósito directo, la mayoría de estos reembolsos llega entre el 8 y el 17 de febrero de 2027.',
      },
    ],
    relacionados: ['75k-soltero', 'horas-extras', 'cabeza-de-familia'],
  },
  {
    slug: '75k-soltero',
    titulo: 'Reembolso IRS 2027: Soltero con $75,000 W-2',
    h1: 'Impuestos y Reembolso IRS 2027 para Soltero con $75,000 Anuales',
    metaDesc: 'Cálculo paso a paso del reembolso IRS 2027 con salario de $75,000 soltero: salto al tramo del 22%, deducción 401(k) y retención W-4.',
    badge: 'Salario $75,000',
    resumenCorto: 'Soltero con $75,000 de ingreso W-2, $4,000 en 401(k) y $8,200 retenidos: cómo evitar el golpe del tramo del 22%.',
    entrada: {
      estadoCivil: 'soltero',
      ingresoBruto: 75000,
      impuestoRetenido: 8200,
      hijosMenores17: 0,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 4000,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Con $75,000 de salario bruto como soltero, $4,000 aportados a 401(k) y $8,200 retenidos en la Casilla 2 del W-2, tu impuesto federal 2027 suma $6,790 (tasa efectiva 9.1%) y tu reembolso estimado es de $1,410. Solo los últimos $4,500 de tu ingreso gravable entran al tramo del 22%.',
    claves: [
      'Tras $4,000 de 401(k) y $16,100 de deducción estándar 2027, tu ingreso gravable queda en $54,900.',
      'El salto del 12% al 22% ocurre en $50,400 de ingreso gravable: solo pagas 22% sobre los $4,500 excedentes ($990).',
      'Cada $1,000 que aportes a tu 401(k) o HSA mientras estás en el tramo del 22% te ahorra $220 directos de impuesto federal.',
      'Revisar tu retención W-4 a mitad de año evita terminar debiendo dinero si recibiste bonos o ingresos 1099 adicionales.',
    ],
    comparativa: [
      { variante: '$75k sin aportes 401(k) ($8,200 retenido)', ingreso: '$75,000', impuestoNeto: '$7,670', creditos: '$0', reembolso: '$530' },
      { variante: '$75k + $4,000 401(k) ($8,200 retenido)', ingreso: '$75,000', impuestoNeto: '$6,790', creditos: '$0', reembolso: '$1,410' },
      { variante: '$75k + $8,500 401(k)/HSA (baja al 12%)', ingreso: '$75,000', impuestoNeto: '$5,800', creditos: '$0', reembolso: '$2,400' },
      { variante: '$75k + $6,000 Horas Extras calificadas', ingreso: '$75,000', impuestoNeto: '$5,620', creditos: '$0', reembolso: '$2,580' },
    ],
    quienDebeRevisar:
      'Si además de tu salario de $75,000 hiciste trabajos freelance o apps (Uber, DoorDash, 1099-NEC) sin apartar el 15.3% de impuesto por cuenta propia + 22% federal, tu reembolso se convertirá rápidamente en saldo a pagar.',
    analisisProfundo: [
      'Ganar $75,000 como soltero te coloca justo encima de la frontera entre el tramo del 12% y el tramo del 22%. Muchas personas temen ganar un aumento porque creen que todo su sueldo pasará al 22%, pero el sistema del IRS es estrictamente progresivo.',
      'Veamos la matemática exacta de 2027: $75,000 menos $4,000 de 401(k) nos da un AGI de $71,000. Restamos la deducción estándar de $16,100 y obtenemos $54,900 gravables. De esa cifra, $12,400 pagan 10% ($1,240), $38,000 pagan 12% ($4,560) y únicamente los $4,500 finales pagan 22% ($990). Total del impuesto federal: $6,790.',
      'Esa frontera de $50,400 crea una oportunidad muy clara: aportar $4,500 extra a un 401(k) o una cuenta HSA te saca por completo del tramo del 22% y reduce tu factura fiscal en $990. Si además trabajaste horas extras calificadas, la deducción adicional se descuenta primero del tramo más alto (22%), multiplicando tu ahorro.',
    ],
    erroresComunes: [
      'No aprovechar el límite de aportación HSA ($4,300+ individual) cuando tienes seguro médico de deducible alto (HDHP).',
      'Ignorar dividendos y ganancias de capital de aplicaciones de inversión (Formulario 1099-B / 1099-DIV).',
      'Dejar la declaración para el 15 de abril sin comprobar si debes hacer un pago estimado o ajuste al W-4.',
    ],
    faqs: [
      {
        q: '¿Cuánto impuesto federal pago si gano $75,000 soltero en 2027?',
        a: 'Sin aportes a retiro, alrededor de $7,670 (10.2% efectivo). Con $4,000 en 401(k), baja a $6,790 (9.1% efectivo).',
      },
      {
        q: '¿Con $75,000 todavía puedo usar IRS Free File?',
        a: 'Sí, si tu AGI está por debajo del límite anual oficial de IRS Free File (históricamente alrededor de $84,000). También puedes usar FreeTaxUSA con $0 en la declaración federal.',
      },
      {
        q: '¿Cómo sé si mi empleador me está reteniendo suficiente?',
        a: 'Divide tu impuesto federal estimado ($6,790) entre 26 cheques quincenales: deberías ver cerca de $261 retenidos de "Federal Income Tax" por cheque para quedar tablas o con ligero reembolso.',
      },
    ],
    relacionados: ['50k-soltero', '100k-casados', 'horas-extras'],
  },
  {
    slug: '100k-casados',
    titulo: 'Reembolso IRS 2027: Casados con $100,000',
    h1: 'Reembolso de Impuestos IRS 2027 para Casados Ganando $100,000',
    metaDesc: 'Ejemplo real de pareja casada con $100,000 combinados y 2 hijos en 2027: deducción estándar $32,200, tramo 12% y Crédito por Hijos.',
    badge: 'Casados $100,000',
    resumenCorto: 'Matrimonio con $100,000 combinados, $6,000 en 401(k), 2 hijos menores de 17 y $5,800 retenidos: por qué siguen en el tramo del 12%.',
    entrada: {
      estadoCivil: 'casado_conjunto',
      ingresoBruto: 100000,
      impuestoRetenido: 5800,
      hijosMenores17: 2,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 6000,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Una pareja casada declarando en conjunto con $100,000 de ingresos combinados, $6,000 en 401(k), 2 hijos menores de 17 años con SSN y $5,800 retenidos paga solo $2,520 de impuesto federal neto en 2027 (tasa efectiva 2.5%) y recibe un reembolso estimado de $3,280.',
    claves: [
      'La deducción estándar conjunta 2027 de $32,200 más $6,000 de 401(k) reduce tu ingreso gravable de $100,000 a $61,800.',
      'El tramo del 12% para casados en conjunto llega hasta $100,800 de ingreso gravable, por lo que esta familia nunca toca el tramo del 22%.',
      'El Crédito Tributario por Hijos ($4,400 por 2 hijos) reduce el impuesto federal bruto de $6,920 a apenas $2,520.',
      'Como todo el CTC se consume como crédito no reembolsable sin activar ACTC ni EITC, NO aplica la retención de la Ley PATH y el reembolso llega en 10 a 21 días.',
    ],
    comparativa: [
      { variante: '$100k Casados sin hijos ($6k 401k)', ingreso: '$100,000', impuestoNeto: '$6,920', creditos: '$0', reembolso: 'Depende W-2' },
      { variante: '$100k Casados + 1 hijo ($5,800 ret.)', ingreso: '$100,000', impuestoNeto: '$4,720', creditos: '$2,200 CTC', reembolso: '$1,080' },
      { variante: '$100k Casados + 2 hijos ($5,800 ret.)', ingreso: '$100,000', impuestoNeto: '$2,520', creditos: '$4,400 CTC', reembolso: '$3,280' },
      { variante: '$100k Casados + 3 hijos ($5,800 ret.)', ingreso: '$100,000', impuestoNeto: '$320', creditos: '$6,600 CTC', reembolso: '$5,480' },
    ],
    quienDebeRevisar:
      'Si ambos cónyuges trabajan y ninguno marcó la casilla de "Dos empleos" en el Paso 2 del W-4, revisen su retención acumulada en octubre: es el error número uno por el que parejas de $100,000 terminan debiendo al IRS.',
    analisisProfundo: [
      'Declarar como Casado en Conjunto (MFJ) es una de las mayores ventajas fiscales del código tributario estadounidense. Para la temporada 2027, la deducción estándar doble de $32,200 y el ancho del tramo del 12% (hasta $100,800 gravables) significan que una pareja puede ganar más de $133,000 brutos antes de pagar un solo dólar al 22%.',
      'En este escenario de $100,000 con $6,000 en aportes 401(k), el ingreso gravable es $61,800. Los primeros $24,800 pagan 10% ($2,480) y los $37,000 restantes pagan 12% ($4,440), sumando $6,920 antes de créditos. Al restar $4,400 por 2 hijos menores de 17 años, el impuesto neto se desploma a $2,520.',
      'Detalle crucial de velocidad de pago: dado que el impuesto base ($6,920) supera el crédito por hijos ($4,400), el 100% del crédito se aplica como CTC no reembolsable y el ACTC queda en $0. Al no haber ACTC ni EITC, tu declaración NO queda retenida por la Ley PATH y puede cobrarse a inicios de febrero si presentas al abrir la temporada.',
    ],
    erroresComunes: [
      'Presentar como Casado por Separado pensando que ahorrarán impuestos: casi siempre elimina créditos y aumenta la tasa efectiva.',
      'Reclamar el Crédito por Hijos en el Paso 3 del W-4 de ambos cónyuges al mismo tiempo (duplicando el crédito y generando saldo a pagar).',
      'No sumar los gastos de guardería elegibles para el Crédito por Cuidado de Hijos y Dependientes si ambos padres trabajan.',
    ],
    faqs: [
      {
        q: '¿Una pareja que gana $100,000 queda sujeta a la Ley PATH?',
        a: 'Con 1, 2 o 3 hijos y $100,000 de ingreso, normalmente NO, porque su impuesto base absorbe todo el CTC y no reclaman ACTC reembolsable ni EITC.',
      },
      {
        q: '¿Conviene declarar juntos o separados si ganamos $100,000?',
        a: 'Casi siempre conviene Casado Declarando en Conjunto (MFJ). Casado por Separado solo suele evaluarse en casos muy específicos de planes de préstamos estudiantiles ligados a ingresos (IDR).',
      },
      {
        q: '¿Cuánto deberíamos retener entre los dos si tenemos 2 hijos?',
        a: 'Con un impuesto federal neto proyectado de $2,520 al año, retener alrededor de $210 a $250 mensuales combinados evita tanto deber dinero como prestarle dinero sin intereses al IRS.',
      },
    ],
    relacionados: ['con-hijos', '75k-soltero', 'cabeza-de-familia'],
  },
  {
    slug: 'cabeza-de-familia',
    titulo: 'Reembolso IRS 2027: Cabeza de Familia (HOH)',
    h1: 'Reembolso IRS 2027 como Cabeza de Familia: Deducción $24,150',
    metaDesc: 'Ventajas reales de declarar Cabeza de Familia en 2027: deducción estándar de $24,150, tramos más amplios, CTC $2,200 y EITC.',
    badge: 'Cabeza de Familia',
    resumenCorto: 'Madre o padre soltero con $46,000 W-2 y 1 hijo menor de 17: por qué Cabeza de Familia ahorra más de $960 frente a Soltero.',
    entrada: {
      estadoCivil: 'cabeza_familia',
      ingresoBruto: 46000,
      impuestoRetenido: 2400,
      hijosMenores17: 1,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 1000,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Un padre o madre soltero que declara como Cabeza de Familia (Head of Household) con $46,000 W-2, $1,000 en 401(k), 1 hijo menor de 17 años con SSN y $2,400 retenidos recibe un reembolso estimado de $3,275 en 2027, combinando la deducción estándar de $24,150, el Crédito por Hijos ($2,200) y el EITC parcial ($1,054).',
    claves: [
      'La deducción estándar 2027 para Cabeza de Familia es $24,150, es decir $8,050 más alta que la de Soltero ($16,100).',
      'El tramo del 10% se amplía hasta $17,700 (frente a $12,400 en Soltero), reduciendo el impuesto federal base antes de aplicar créditos.',
      'Debes estar soltero (o considerado soltero según reglas del IRS), pagar más del 50% de los gastos del hogar y vivir con un dependiente calificable más de la mitad del año.',
      'Si tu reembolso incluye EITC o ACTC, el IRS liberará el depósito directo a partir de finales de febrero de 2027 por la Ley PATH.',
    ],
    comparativa: [
      { variante: 'Declarando como Soltero ($46k, 1 hijo)', ingreso: '$46,000', impuestoNeto: '$1,040', creditos: '$2,200 CTC + EITC', reembolso: '$2,414' },
      { variante: 'Declarando Cabeza de Familia ($46k, 1 hijo)', ingreso: '$46,000', impuestoNeto: '$0', creditos: '$2,200 CTC + $1,054 EITC', reembolso: '$3,275' },
      { variante: 'Cabeza de Familia ($46k, 2 hijos)', ingreso: '$46,000', impuestoNeto: '$0', creditos: '$4,400 CTC/ACTC + EITC', reembolso: '$6,900+' },
      { variante: 'Cabeza de Familia ($62k, 1 hijo)', ingreso: '$62,000', impuestoNeto: '$1,996', creditos: '$2,200 CTC', reembolso: 'Retenido - $1,996' },
    ],
    quienDebeRevisar:
      'Si vives con tu pareja sin estar casados, solo UNO de los dos puede declarar como Cabeza de Familia (quien pague más del 50% de la renta, comida y servicios del hogar); el otro debe declarar como Soltero.',
    analisisProfundo: [
      'El estado civil de Cabeza de Familia (HOH) es uno de los más auditados pero también uno de los más beneficiosos para padres y madres solteros o quienes mantienen a un padre mayor. En 2027, elegir Cabeza de Familia en lugar de Soltero te otorga $8,050 extra de ingreso libre de impuestos desde el primer minuto.',
      'Con $46,000 brutos y $1,000 de 401(k), tu AGI es $45,000. Al restar $24,150 de deducción estándar, el ingreso gravable cae a $20,850: $17,700 al 10% ($1,770) y $3,150 al 12% ($378), sumando $2,148 de impuesto federal bruto. El Crédito Tributario por Hijos ($2,200) elimina por completo esos $2,148 y deja $52 reembolsables vía ACTC.',
      'Además, con $45,000 de AGI y 1 hijo calificable con SSN, todavía quedas por debajo del límite de $51,593 del EITC 2027, sumando aproximadamente $1,054 adicionales en efectivo. Sumando tus $2,400 retenidos en la Casilla 2 del W-2, el reembolso final supera los $3,275.',
    ],
    erroresComunes: [
      'Declarar como Soltero por costumbre cuando calificas legalmente como Cabeza de Familia, regalando entre $800 y $1,500 al IRS.',
      'No guardar recibos de alquiler, hipoteca, luz o agua a tu nombre para demostrar que cubriste más del 50% del hogar.',
      'Reclamar al mismo hijo en dos declaraciones distintas (ambos padres divorciados), lo que congela ambos reembolsos.',
    ],
    faqs: [
      {
        q: '¿Puedo ser Cabeza de Familia si mantengo a mi mamá o papá?',
        a: 'Sí, incluso si tu padre o madre no vive en tu misma casa, siempre que califique como tu dependiente y tú pagues más del 50% del costo de mantener su vivienda principal.',
      },
      {
        q: '¿Cuánto es la deducción estándar de Cabeza de Familia en 2027?',
        a: 'Es $24,150 para el año fiscal 2026 (que se declara en la primavera de 2027).',
      },
      {
        q: '¿Cabeza de Familia siempre cae en la Ley PATH?',
        a: 'No por el estado civil en sí, sino únicamente cuando tu declaración incluye Crédito por Ingreso del Trabajo (EITC) o la porción reembolsable ACTC del crédito por hijos.',
      },
    ],
    relacionados: ['con-hijos', 'eitc-2027', 'itin-dependientes'],
  },
  {
    slug: 'eitc-2027',
    titulo: 'Crédito EITC 2027: Límites y Reembolso Máximo',
    h1: 'Crédito por Ingreso del Trabajo (EITC) 2027: Tabla y Cálculo',
    metaDesc: 'Consulta los montos máximos del EITC 2027 (hasta $8,231 con 3+ hijos), límites de ingreso por estado civil y fechas de pago Ley PATH.',
    badge: 'EITC hasta $8,231',
    resumenCorto: 'Familia con $34,000 de ingreso ganado y 2 hijos con SSN: cómo el EITC ($5,187) y el ACTC ($3,400) generan un reembolso masivo.',
    entrada: {
      estadoCivil: 'cabeza_familia',
      ingresoBruto: 34000,
      impuestoRetenido: 1100,
      hijosMenores17: 2,
      otrosDependientes: 0,
      horasExtrasPropinas: 0,
      aportesRetiroHsa: 0,
      tipoId: 'ssn',
    },
    respuestaDirecta:
      'Un hogar Cabeza de Familia con $34,000 de ingreso W-2, $1,100 retenidos y 2 hijos menores de 17 años con SSN obtiene un reembolso federal estimado de $9,687 en 2027. De ese total, $5,187 provienen del EITC, $3,400 del ACTC reembolsable y $1,100 de tu retención W-2.',
    claves: [
      'Los créditos máximos del EITC 2027 son: $664 (0 hijos), $4,427 (1 hijo), $7,316 (2 hijos) y $8,231 (3 o más hijos calificables).',
      'El EITC es 100% reembolsable: aunque tu impuesto federal sea $0, el IRS te deposita el crédito íntegro en tu cuenta bancaria.',
      'Requisito estricto: debes tener ingreso ganado (W-2 o trabajo independiente neto), SSN válido para todos los incluidos y menos de $11,950 en ingresos por inversiones.',
      'Toda declaración con EITC está sujeta por ley a la retención PATH Act hasta mediados de febrero de 2027.',
    ],
    comparativa: [
      { variante: '0 hijos (Límite $19,590 Solt. / $26,820 Cas.)', ingreso: '$14,000', impuestoNeto: '$0', creditos: 'Hasta $664 EITC', reembolso: 'Hasta $664 + W-2' },
      { variante: '1 hijo (Límite $51,593 Solt. / $58,863 Cas.)', ingreso: '$28,000', impuestoNeto: '$0', creditos: 'Hasta $4,427 EITC', reembolso: 'Hasta $6,127 + W-2' },
      { variante: '2 hijos (Límite $58,629 Solt. / $65,899 Cas.)', ingreso: '$34,000', impuestoNeto: '$0', creditos: '$5,187 EITC + $3,400 ACTC', reembolso: '$9,687' },
      { variante: '3+ hijos (Límite $62,974 Solt. / $70,224 Cas.)', ingreso: '$34,000', impuestoNeto: '$0', creditos: 'Hasta $8,231 EITC + ACTC', reembolso: '$11,000+' },
    ],
    quienDebeRevisar:
      'Si declaras como Casado por Separado (MFS) o tienes ingresos por inversiones (dividendos, intereses, ventas de cripto o acciones) superiores al límite anual del IRS, pierdes la elegibilidad total del EITC.',
    analisisProfundo: [
      'El Crédito por Ingreso del Trabajo (EITC) es el mayor impulso económico del año para trabajadores de ingresos bajos y moderados en Estados Unidos. A diferencia de una deducción que solo reduce tu base gravable, el EITC es dinero reembolsable directo que se suma a tu devolución incluso cuando no debes un centavo de impuesto federal.',
      'En nuestro ejemplo de $34,000 como Cabeza de Familia con 2 hijos, la deducción estándar de $24,150 deja $9,850 gravables ($985 de impuesto base al 10%). El Crédito por Hijos ($4,400) absorbe esos $985 y libera el tope de $3,400 reembolsables de ACTC ($1,700 por cada hijo). Luego se suma el EITC calculado en su tramo de reducción gradual sobre $34,000 ($5,187) más los $1,100 retenidos en el W-2.',
      'Para cobrar tu EITC sin retrasos extra en 2027, presenta electrónicamente a finales de enero o primera semana de febrero y elige depósito directo. Aunque la Ley PATH impide liberar fondos antes de mediados de febrero, tener tu declaración ya validada en la fila te coloca en el primer lote de depósitos a finales de febrero.',
    ],
    erroresComunes: [
      'Creer que el IRS solo retiene la parte del EITC y te manda el resto antes: la Ley PATH retiene el reembolso completo hasta mediados de febrero.',
      'Olvidar declarar un W-2 pequeño de un trabajo temporal, lo que genera discrepancia automática con los registros del IRS.',
      'No verificar que los hijos vivieron contigo en Estados Unidos más de la mitad de 2026.',
    ],
    faqs: [
      {
        q: '¿Cuál es el reembolso máximo del EITC en 2027?',
        a: 'Hasta $8,231 con 3 o más hijos calificables, $7,316 con 2 hijos, $4,427 con 1 hijo y $664 sin hijos.',
      },
      {
        q: '¿Cuándo depositan el reembolso de EITC en 2027?',
        a: 'Tras levantarse la retención de la Ley PATH a mediados de febrero, el IRS proyecta que la mayoría de los depósitos directos de EITC/ACTC lleguen entre el 26 de febrero y el 3 de marzo de 2027.',
      },
      {
        q: '¿Puedo recibir EITC si trabajo por mi cuenta (1099)?',
        a: 'Sí, siempre que reportes tus ingresos y gastos reales en el Anexo C (Schedule C) y tengas ganancia neta positiva de trabajo por cuenta propia.',
      },
    ],
    relacionados: ['con-hijos', 'cabeza-de-familia', '50k-soltero'],
  },
];

export function obtenerEscenarioConCalculo(slug: string): {
  spec: EscenarioSpec;
  calculo: ResultadoReembolso2027;
} | null {
  const spec = ESCENARIOS.find((e) => e.slug === slug);
  if (!spec) return null;
  return { spec, calculo: calcularReembolsoIRS2027(spec.entrada) };
}
