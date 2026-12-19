export interface GuiaIRS {
  slug: string;
  titulo: string; // <= 54 chars
  h1: string;
  metaDesc: string; // 100..150 chars
  categoria: string;
  fechaActualizacion: string;
  tiempoLectura: string;
  respuestaRapida: string;
  ctaUrl: string;
  ctaTexto: string;
  puntosClave: string[];
  tablaTitulo: string;
  tablaHeaders: string[];
  tablaFilas: string[][];
  secciones: { h2: string; parrafos: string[] }[];
  cuandoEsperarOCambiar: string;
  faqs: { q: string; a: string }[];
  relacionadas: string[];
}

export const GUIAS_IRS: GuiaIRS[] = [
  {
    slug: 'cuando-llega-mi-reembolso-2027',
    titulo: 'Cuándo Llega mi Reembolso IRS 2027: Fechas',
    h1: '¿Cuándo Llega mi Reembolso de Impuestos del IRS en 2027?',
    metaDesc: 'Fechas estimadas de depósito directo del IRS 2027 según tu día de e-file, rastreo en ¿Dónde está mi reembolso? y aviso Ley PATH.',
    categoria: 'Fechas de Pago',
    fechaActualizacion: '2026-12-18',
    tiempoLectura: '5 min',
    respuestaRapida:
      'Si presentas tu declaración electrónica (e-file) con depósito directo y sin créditos retenidos por la Ley PATH, el IRS deposita más del 90% de los reembolsos en 10 a 21 días calendario. Si reclamas EITC o ACTC, la ley federal retiene el pago hasta mediados de febrero, con depósitos proyectados entre el 26 de febrero y el 3 de marzo de 2027.',
    ctaUrl: '/calendario/',
    ctaTexto: 'Ver calendario completo de depósitos 2027',
    puntosClave: [
      'La temporada oficial del IRS 2027 abre a finales de enero (proyectado 25 de enero de 2027) y cierra el jueves 15 de abril de 2027.',
      'El depósito directo combinado con e-file es entre 4 y 6 semanas más rápido que enviar el Formulario 1040 en papel por correo.',
      'La herramienta oficial "¿Dónde está mi reembolso?" en irs.gov/es muestra tu estado 24 horas después de que el IRS acepta tu declaración electrónica.',
      'Las declaraciones con EITC o ACTC se actualizan en la herramienta del IRS alrededor del 20 de febrero de 2027 con fecha exacta de depósito.',
    ],
    tablaTitulo: 'Tiempos Estimados de Reembolso IRS 2027 por Método',
    tablaHeaders: ['Método de Declaración', 'Forma de Cobro', 'Sin Ley PATH', 'Con EITC / ACTC (Ley PATH)'],
    tablaFilas: [
      ['E-file (electrónica)', 'Depósito directo', '10 a 21 días', 'Finales de feb – inicios de mar 2027'],
      ['E-file (electrónica)', 'Cheque por correo', '3 a 4 semanas', 'Primera quincena de marzo 2027'],
      ['Papel por correo', 'Depósito directo', '4 a 6 semanas', 'Finales de marzo 2027'],
      ['Papel por correo', 'Cheque por correo', '6 a 8 semanas', 'Abril 2027'],
      ['Con renovación ITIN (W-7)', 'Depósito / Cheque', '7 a 11 semanas', 'No aplica EITC/ACTC'],
    ],
    secciones: [
      {
        h2: 'Cómo funciona el ciclo semanal de depósitos del IRS',
        parrafos: [
          'Aunque el IRS indica un plazo general de 21 días calendario, en la práctica procesa las declaraciones electrónicas en lotes diarios y semanales (código de ciclo 05 los viernes en tu transcripción de cuenta). Quienes envían un e-file limpio con W-2 exactos y depósito directo suelen ver el dinero acreditado entre los días 10 y 14.',
          'Recuerda que tu banco también influye: cuentas fintech y cooperativas que ofrecen depósito anticipado suelen liberar el dinero hasta 2 días antes de la fecha oficial publicada por el IRS (código 846 en tu Account Transcript), mientras que bancos tradicionales lo muestran el mismo día hábil.',
        ],
      },
      {
        h2: 'Cómo rastrear tu reembolso paso a paso en irs.gov/es',
        parrafos: [
          'Para consultar el estado real en "¿Dónde está mi reembolso?" (Where’s My Refund?) o en la app oficial IRS2Go, solo necesitas tres datos: tu SSN o ITIN, tu estado civil tributario exacto y el monto entero en dólares de tu reembolso federal estimado.',
          'El rastreador muestra tres barras claras: Declaración Recibida, Reembolso Aprobado y Reembolso Enviado. El sistema se actualiza una vez al día durante la madrugada, por lo que revisarlo diez veces al día no cambia la fecha ni acelera la revisión.',
        ],
      },
      {
        h2: 'Razones reales que retrasan un reembolso más de 21 días',
        parrafos: [
          'Los retrasos más frecuentes en 2027 provienen de errores simples: un número de cuenta o ruta bancaria mal escrito, diferencias entre el ingreso de tu W-2 y lo que reportó tu empleador, omisión del Formulario 1095-A del Mercado de Seguros Médicos (Obamacare) o una solicitud de verificación de identidad mediante carta 5071C.',
          'Si pasaron más de 21 días desde la aceptación electrónica sin aviso en el portal, consulta tu transcripción de impuestos en tu cuenta oficial de irs.gov/es antes de llamar por teléfono: los códigos 570 (retención temporal) o 971 (aviso enviado) te dirán exactamente qué revisar.',
        ],
      },
    ],
    cuandoEsperarOCambiar:
      'No presentes una declaración enmendada (1040-X) ni vuelvas a enviar otra declaración solo porque tu reembolso está en revisión PATH Act: duplicar envíos puede congelar tu dinero de 12 a 16 semanas.',
    faqs: [
      {
        q: '¿Si declaro el primer día de enero me pagan antes?',
        a: 'Sí para declaraciones sin EITC ni ACTC. Si reclamas EITC o ACTC, presentar temprano te asegura estar en el primer lote que se libera tras el 15 de febrero, pero nadie cobra antes del levantamiento legal de la Ley PATH.',
      },
      {
        q: '¿Qué significa si desaparecen las barras en "¿Dónde está mi reembolso?"?',
        a: 'Suele ocurrir durante una actualización de lote o cuando el IRS revisa un crédito o un Formulario 1095-A. Revisa tu buzón físico y tu cuenta en irs.gov/es por si emitieron una carta de verificación.',
      },
      {
        q: '¿Puedo dividir mi reembolso en dos cuentas bancarias?',
        a: 'Sí. Usando el Formulario 8888 puedes dividir tu depósito directo en hasta tres cuentas de cheques o ahorros distintas en Estados Unidos.',
      },
    ],
    relacionadas: ['ley-path-fechas-2027', 'credito-tributario-hijos-2027', 'como-llenar-w4-2027'],
  },
  {
    slug: 'ley-path-fechas-2027',
    titulo: 'Ley PATH 2027: Fechas de Liberación EITC y ACTC',
    h1: 'Ley PATH 2027: Fechas Exactas de Retención para EITC y ACTC',
    metaDesc: 'Todo sobre la Ley PATH en 2027: a quién aplica, qué día se levanta la retención del IRS y cuándo llega el depósito directo EITC y ACTC.',
    categoria: 'Ley PATH',
    fechaActualizacion: '2026-12-18',
    tiempoLectura: '5 min',
    respuestaRapida:
      'La Ley PATH obliga por estatuto federal al IRS a retener el reembolso completo de toda declaración que reclame el EITC o el Crédito Tributario Adicional por Hijos (ACTC) hasta mediados de febrero de 2027. Tras el feriado del Día de los Presidentes (15 de febrero de 2027), los primeros depósitos directos se proyectan entre el 26 de febrero y el 3 de marzo de 2027.',
    ctaUrl: '/#calculadora',
    ctaTexto: 'Verificar si mi cálculo activa la Ley PATH',
    puntosClave: [
      'Aplica únicamente si tu declaración incluye EITC (Crédito por Ingreso del Trabajo) o ACTC (parte reembolsable de hasta $1,700 por hijo).',
      'Si solo usas el Crédito Tributario por Hijos no reembolsable (CTC) para bajar tu impuesto y tu ACTC es $0, NO te afecta la Ley PATH.',
      'La retención congela el 100% del reembolso, no solo la parte correspondiente al crédito por hijos o al EITC.',
      'En 2027 el 15 de febrero coincide con el feriado federal del Día de los Presidentes, por lo que el primer procesamiento masivo corre al martes 16 de febrero.',
    ],
    tablaTitulo: 'Cronograma Proyectado Ley PATH 2027 (EITC y ACTC)',
    tablaHeaders: ['Hito Ley PATH 2027', 'Fecha Proyectada', 'Qué Verás en irs.gov/es'],
    tablaFilas: [
      ['Apertura de e-file IRS 2027', '25 de enero de 2027', 'Declaración aceptada; aviso informativo PATH'],
      ['Feriado Día de los Presidentes', '15 de febrero de 2027', 'Bancos y sistemas federales cerrados'],
      ['Levantamiento legal de retención', '16 de febrero de 2027', 'Inicio de emisión de códigos 846 en transcripciones'],
      ['Actualización masiva portal IRS', '20 de febrero de 2027', 'Fecha exacta de depósito visible en rastreador'],
      ['Primer lote de depósitos directos', '26 feb – 3 mar 2027', 'Fondos acreditados en cuentas bancarias'],
    ],
    secciones: [
      {
        h2: 'Por qué existe la Ley PATH y cómo saber si te afecta',
        parrafos: [
          'La Ley de Protección a los Estadounidenses contra Aumentos de Impuestos (PATH Act) se promulgó para dar al IRS tiempo adicional de cruzar los Formularios W-2 enviados por los empleadores contra las declaraciones que reclaman créditos reembolsables altos, reduciendo el fraude de identidad.',
          'Para saber con certeza si caes en la Ley PATH 2027, revisa dos líneas de tu Formulario 1040 antes de enviar: la línea del Crédito por Ingreso del Trabajo (EITC) y la línea del Crédito Tributario Adicional por Hijos (ACTC, calculado en el Anexo 8812). Si cualquiera de las dos tiene un número mayor a $0, tu reembolso espera hasta mediados de febrero.',
        ],
      },
      {
        h2: 'Diferencia clave entre CTC normal y ACTC reembolsable',
        parrafos: [
          'Muchas familias con ingresos medios ($85,000 a $150,000) creen erróneamente que por tener hijos su dinero quedará retenido hasta marzo. En realidad, si tu impuesto federal antes de créditos es mayor que tu Crédito por Hijos ($2,200 por hijo), consumes todo el beneficio como CTC no reembolsable y tu ACTC es $0.',
          'En ese caso, la Ley PATH no se activa en absoluto y puedes recibir tu depósito directo en 10 a 14 días a principios de febrero, siempre que hayas elegido e-file y depósito directo.',
        ],
      },
      {
        h2: 'Cómo evitar demoras adicionales al salir de la Ley PATH',
        parrafos: [
          'El error más costoso en febrero es aceptar préstamos anticipados de reembolso con comisiones altas o errores de preparación apresurada. En lugar de pagar $100 o $300 en cargos por adelanto, presenta un e-file limpio en los primeros días de febrero con tus W-2 finales en mano.',
          'Verifica también que el nombre y número de cuenta bancaria coincidan con el titular de la declaración para que el banco no rebote el depósito directo y lo convierta en un cheque por correo que tarda 3 semanas extra.',
        ],
      },
    ],
    cuandoEsperarOCambiar:
      'Si tu declaración fue aceptada en enero y el portal muestra el mensaje de la Ley PATH, no llames al IRS antes del 3 de marzo de 2027: los agentes telefónicos no tienen facultades para liberar la retención antes de fecha.',
    faqs: [
      {
        q: '¿El IRS puede pagar el EITC antes del 15 de febrero en casos de emergencia?',
        a: 'No. Es una prohibición fijada por ley federal del Congreso; el IRS no tiene autorización para hacer excepciones individuales.',
      },
      {
        q: '¿Qué significa el código 846 en mi transcripción del IRS?',
        a: 'El código 846 ("Refund issued") indica que el IRS ya aprobó tu reembolso y programó la fecha exacta de depósito directo que aparece a la derecha del código.',
      },
      {
        q: '¿La Ley PATH afecta mi reembolso estatal?',
        a: 'No directamente. Cada estado procesa su reembolso con su propio calendario, por lo que es común recibir el reembolso estatal en febrero antes del reembolso federal.',
      },
    ],
    relacionadas: ['cuando-llega-mi-reembolso-2027', 'credito-tributario-hijos-2027', 'reembolso-con-itin-2027'],
  },
  {
    slug: 'credito-tributario-hijos-2027',
    titulo: 'Crédito Tributario por Hijos 2027: $2,200',
    h1: 'Crédito Tributario por Hijos (CTC) 2027: Requisitos y $2,200',
    metaDesc: 'Guía completa del Crédito Tributario por Hijos 2027: monto de $2,200, parte reembolsable ACTC de $1,700, límites de ingreso y regla SSN.',
    categoria: 'Créditos Familiares',
    fechaActualizacion: '2026-12-18',
    tiempoLectura: '6 min',
    respuestaRapida:
      'Para la temporada fiscal 2027, el Crédito Tributario por Hijos (CTC) otorga hasta $2,200 por cada hijo menor de 17 años con SSN válido para empleo. Hasta $1,700 por hijo pueden recibirse en efectivo como crédito reembolsable (ACTC) si tu impuesto federal llega a $0, mientras que dependientes mayores de 17 o con ITIN califican para $500 (ODC).',
    ctaUrl: '/escenarios/con-hijos/',
    ctaTexto: 'Ver ejemplo calculado con 2 hijos',
    puntosClave: [
      'Monto máximo CTC 2027: $2,200 por hijo calificable menor de 17 años al 31 de diciembre de 2026.',
      'Porción reembolsable máxima (ACTC): hasta $1,700 por hijo, sujeta al 15% del ingreso ganado que exceda $2,500.',
      'Umbrales completos sin reducción: hasta $200,000 de AGI (soltero/cabeza de familia) o $400,000 (casados en conjunto).',
      'Otros dependientes (hijos de 17+ años, estudiantes universitarios o padres mantenidos): $500 no reembolsables vía ODC.',
    ],
    tablaTitulo: 'Resumen Crédito Tributario por Hijos (CTC / ACTC / ODC) 2027',
    tablaHeaders: ['Tipo de Crédito', 'Monto Máximo 2027', 'Reembolsable', 'Requisito Clave'],
    tablaFilas: [
      ['Crédito por Hijos (CTC)', '$2,200 / hijo', 'Parcial (vía ACTC)', 'Menor de 17 años + SSN válido'],
      ['Crédito Adicional (ACTC)', 'Hasta $1,700 / hijo', 'Sí (100% efectivo)', 'Ingreso ganado > $2,500 (15%)'],
      ['Otros Dependientes (ODC)', '$500 / dependiente', 'No (solo baja impuesto)', 'Mayor de 17 años o dependiente con ITIN'],
      ['Reducción gradual (Phase-out)', '-$50 por cada $1,000', 'Aplica sobre umbral', 'AGI > $200k Solt. / > $400k Casados'],
    ],
    secciones: [
      {
        h2: 'Los 7 requisitos oficiales para reclamar a un hijo en 2027',
        parrafos: [
          'El IRS verifica siete criterios simultáneos para otorgar el CTC de $2,200: edad (16 años o menos al cierre de 2026), parentesco directo (hijo, hijastro, hermano o nieto elegible), manutención (el hijo no se mantuvo en más del 50% por sí mismo), dependencia (reclamado en tu 1040), ciudadanía o residencia en EE. UU., residencia compartida (vivió contigo más de la mitad del año) y Número de Seguro Social válido para empleo emitido antes de la fecha límite de declaración.',
          'Si falta cualquiera de los siete requisitos, por ejemplo si el hijo cumplió 17 años en diciembre de 2026 o tiene ITIN en lugar de SSN, el software de impuestos lo reclasifica automáticamente al Crédito por Otros Dependientes de $500.',
        ],
      },
      {
        h2: 'Cómo se calcula la parte reembolsable (ACTC) paso a paso',
        parrafos: [
          'Primero, tu CTC total ($2,200 multiplicado por el número de hijos) se resta de tu impuesto federal. Si tu impuesto era $1,500 y tienes 1 hijo ($2,200), reduces tu impuesto a $0 y te sobran $700 de crédito sin usar.',
          'Luego el Anexo 8812 verifica el límite de ingreso ganado: tomas tu ingreso salarial W-2 o 1099 neto, restas $2,500 y multiplicas por 15%. Con $30,000 de ingreso ganado, el 15% de $27,500 equivale a $4,125, más que suficiente para recibir esos $700 sobrantes en efectivo (siempre con tope de $1,700 por hijo).',
        ],
      },
      {
        h2: 'Reglas para padres divorciados o separados',
        parrafos: [
          'Por defecto, solo el padre o madre con custodia física (con quien el niño durmió más noches durante 2026) puede reclamar el CTC, el EITC y el estado de Cabeza de Familia.',
          'El padre con custodia puede ceder el Crédito Tributario por Hijos al otro progenitor firmando el Formulario 8332, pero atención: incluso con el Formulario 8332 firmado, el EITC y Cabeza de Familia jamás pueden transferirse al padre sin custodia.',
        ],
      },
    ],
    cuandoEsperarOCambiar:
      'Si tu hijo nació en los últimos días de diciembre de 2026, asegúrate de recibir su tarjeta de Seguro Social antes de presentar tu 1040: califica por el año completo como si hubiera nacido el 1 de enero.',
    faqs: [
      {
        q: '¿Mi hijo nacido en diciembre de 2026 recibe los $2,200 completos en 2027?',
        a: 'Sí. El IRS trata a un bebé nacido cualquier día de 2026 como residente todo el año, otorgando el crédito completo siempre que cuente con SSN antes de declarar.',
      },
      {
        q: '¿Si no tuve ingresos en 2026 puedo recibir los $1,700 del ACTC?',
        a: 'No. La fórmula del ACTC requiere más de $2,500 de ingreso ganado (salario W-2 o ganancia neta por cuenta propia) para generar crédito reembolsable.',
      },
      {
        q: '¿Qué formulario se usa para calcular el CTC y el ACTC?',
        a: 'Se utiliza el Anexo 8812 (Schedule 8812) junto con tu Formulario 1040.',
      },
    ],
    relacionadas: ['ley-path-fechas-2027', 'reembolso-con-itin-2027', 'cuando-llega-mi-reembolso-2027'],
  },
  {
    slug: 'reembolso-con-itin-2027',
    titulo: 'Reembolso IRS 2027 con ITIN: Guía y Reglas',
    h1: 'Cómo Declarar y Obtener Reembolso IRS 2027 con ITIN',
    metaDesc: 'Guía práctica en español para declarar impuestos 2027 con ITIN: crédito de $500 por dependientes, renovación W-7 y tiempos de pago.',
    categoria: 'ITIN y Familia',
    fechaActualizacion: '2026-12-18',
    tiempoLectura: '5 min',
    respuestaRapida:
      'Si declaras impuestos en 2027 con un ITIN vigente, tienes derecho a la deducción estándar completa ($16,100 soltero / $32,200 casados), al Crédito por Otros Dependientes (ODC) de $500 por dependiente y al reembolso del 100% del impuesto federal retenido de más en tu W-2. El EITC y el CTC reembolsable sí requieren SSN válido.',
    ctaUrl: '/escenarios/itin-dependientes/',
    ctaTexto: 'Simular mi reembolso con ITIN ahora',
    puntosClave: [
      'Un ITIN activo permite presentar por e-file con la mayoría de los preparadores autorizados y cobrar por depósito directo en cuenta bancaria en EE. UU.',
      'El Crédito por Otros Dependientes (ODC) otorga hasta $500 no reembolsables por cada dependiente calificable con ITIN.',
      'Revisa la vigencia de tu ITIN antes de febrero: cualquier ITIN que no se haya usado en una declaración federal en los últimos 3 años expira automáticamente.',
      'Nunca envíes tu pasaporte original por correo si puedes acudir a un Agente Tramitador Certificado (CAA) listado en irs.gov/es.',
    ],
    tablaTitulo: 'Comparativa de Beneficios Fiscales 2027: ITIN vs SSN',
    tablaHeaders: ['Beneficio Fiscal IRS 2027', 'Con ITIN Vigente', 'Con SSN Válido', 'Observación Clave'],
    tablaFilas: [
      ['Deducción Estándar ($16,100–$32,200)', 'Sí, 100% elegible', 'Sí, 100% elegible', 'Mismas tablas para todos'],
      ['Reembolso de retención W-2 (Casilla 2)', 'Sí, 100% elegible', 'Sí, 100% elegible', 'Devuelve exceso retenido'],
      ['Crédito Otros Dependientes ($500 ODC)', 'Sí, elegible', 'Sí, elegible', 'No reembolsable (baja impuesto a $0)'],
      ['Crédito por Hijos ($2,200 / ACTC $1,700)', 'No (hijos con ITIN)', 'Sí, elegible', 'Requiere SSN del hijo'],
      ['Crédito EITC (hasta $8,231)', 'No elegible', 'Sí, elegible', 'Requiere SSN de declarantes e hijos'],
    ],
    secciones: [
      {
        h2: 'Cómo comprobar si tu ITIN necesita renovación en 2027',
        parrafos: [
          'El IRS desactiva automáticamente los ITIN que no aparecieron en ninguna declaración federal durante tres años tributarios consecutivos. Si tu número no se usó en 2023, 2024 ni 2025, expirará y deberás presentar el Formulario W-7 junto con tu declaración 2027.',
          'Si envías una declaración con un ITIN vencido sin renovar, el IRS procesa la declaración pero elimina los créditos por dependientes (como el ODC de $500) y te envía el aviso CP48, retrasando tu dinero durante meses.',
        ],
      },
      {
        h2: 'Declarar con W-2 cuando el SSN de nómina no coincide con tu ITIN',
        parrafos: [
          'Un caso común en la comunidad trabajadora es tener un Formulario W-2 emitido bajo un número distinto al ITIN oficial. Al declarar correctamente, tu preparador autorizado ingresa tu ITIN oficial en el Formulario 1040 mientras vincula el W-2 exactamente como fue emitido para reportar los ingresos y retenciones reales.',
          'Llevar un historial limpio de declaraciones federales anuales con ITIN no solo te permite recuperar retenciones en exceso, sino que también respalda trámites financieros, préstamos hipotecarios y procesos migratorios de buen carácter moral.',
        ],
      },
      {
        h2: 'Cómo cobrar tu reembolso con ITIN sin perder comisiones',
        parrafos: [
          'Si tienes cuenta bancaria en Estados Unidos (muchos bancos y cooperativas abren cuentas con ITIN y pasaporte vigente), solicita depósito directo en tu Formulario 1040. Evitas así pagar entre 2% y 5% en casas de cambio de cheques y reduces el riesgo de extravío postal.',
          'Recuerda que para cobrar un cheque físico del Tesoro a nombre de ambos cónyuges, ambos deben endosarlo y presentar identificación válida.',
        ],
      },
    ],
    cuandoEsperarOCambiar:
      'Evita preparadores "fantasma" que no firman la casilla de Paid Preparer ni incluyen su número PTIN en tu 1040: el contribuyente siempre es legalmente responsable por créditos indebidos.',
    faqs: [
      {
        q: '¿Puedo usar TurboTax o FreeTaxUSA con ITIN?',
        a: 'Sí, las plataformas principales permiten declarar electrónicamente con un ITIN ya vigente. Sin embargo, si necesitas tramitar un ITIN nuevo o renovarlo con W-7, deberás presentar en papel o mediante un CAA.',
      },
      {
        q: '¿Cuánto cuesta renovar un ITIN ante el IRS?',
        a: 'El trámite oficial del Formulario W-7 ante el IRS es completamente gratuito ($0). Solo pagas honorarios si decides contratar a un preparador o Agente Tramitador Certificado (CAA).',
      },
      {
        q: '¿Si declaro con ITIN mis datos se comparten automáticamente?',
        a: 'El Código de Rentas Internas (Sección 6103) establece reglas estrictas de confidencialidad fiscal sobre las declaraciones de impuestos presentadas ante el IRS.',
      },
    ],
    relacionadas: ['credito-tributario-hijos-2027', 'como-llenar-w4-2027', 'cuando-llega-mi-reembolso-2027'],
  },
  {
    slug: 'como-llenar-w4-2027',
    titulo: 'Cómo Llenar el Formulario W-4 en 2027 (Guía)',
    h1: 'Cómo Llenar el Formulario W-4 en 2027 para No Deber al IRS',
    metaDesc: 'Aprende paso a paso cómo llenar el Formulario W-4 del IRS en 2027: Paso 2 (dos empleos), Paso 3 (hijos $2,200) y Paso 4 (retención extra).',
    categoria: 'Nómina y W-4',
    fechaActualizacion: '2026-12-18',
    tiempoLectura: '5 min',
    respuestaRapida:
      'Para no deber dinero al IRS en 2027 ni regalar un préstamo sin intereses, completa el Paso 1 con tu estado civil real, marca la Casilla 2(c) si tienes dos empleos o tu pareja trabaja, escribe $2,200 por cada hijo menor de 17 en el Paso 3 solo en el trabajo mejor pagado, y usa la línea 4(c) si quieres añadir una retención extra fija por cheque.',
    ctaUrl: '/#calculadora',
    ctaTexto: 'Probar mi retención en la calculadora 2027',
    puntosClave: [
      'El W-4 moderno ya no usa "exemptions" ni números como 0, 1 o 2: trabaja con dólares exactos de créditos y retención adicional.',
      'El error más caro es olvidar el Paso 2 cuando hay dos salarios en casa: ambos empleadores aplican la deducción estándar completa y te retienen de menos.',
      'Si reclamas hijos en el Paso 3 ($2,200 cada uno), tu cheque semanal sube de inmediato, pero tu reembolso en primavera será más pequeño.',
      'Puedes actualizar tu W-4 con Recursos Humanos cuantas veces quieras durante el año; el cambio suele reflejarse en 1 o 2 ciclos de nómina.',
    ],
    tablaTitulo: 'Guía Rápida de los 5 Pasos del Formulario W-4 (2027)',
    tablaHeaders: ['Sección W-4', 'Qué Poner', 'Impacto en tu Cheque', 'Impacto en Reembolso 2027'],
    tablaFilas: [
      ['Paso 1 (Estado Civil)', 'Soltero, Casado o Cabeza Familia', 'Define deducción estándar base', 'Base exacta de tu impuesto'],
      ['Paso 2 (Múltiples Empleos)', 'Marcar 2(c) si ambos ganan similar', 'Retiene más por cheque', 'Evita deber $1,500–$3,500'],
      ['Paso 3 (Dependientes)', '$2,200 × hijos <17 + $500 × otros', 'Aumenta tu cheque neto', 'Reduce reembolso (te lo adelanta)'],
      ['Paso 4(a) (Otros Ingresos)', 'Intereses, 1099 o rentas sin retención', 'Retiene más por cheque', 'Cubre impuestos extra'],
      ['Paso 4(c) (Retención Extra)', 'Ej. $25 o $50 extra por cheque', 'Baja ligeramente el cheque', 'Aumenta reembolso garantizado'],
    ],
    secciones: [
      {
        h2: 'Qué elegir si prefieres reembolso grande vs cheque semanal más alto',
        parrafos: [
          'Un reembolso de $3,000 no es un regalo del gobierno: en la mayoría de los casos (fuera de créditos reembolsables como EITC y ACTC), es dinero tuyo que retuvieron de más durante 12 meses sin pagarte intereses. Sin embargo, muchas familias prefieren ahorrar de forma automática vía reembolso para cubrir metas grandes en febrero o marzo.',
          'Si quieres maximizar tu reembolso de primavera, deja el Paso 3 en blanco o pon una cifra conservadora en la línea 4(c) (por ejemplo $20 o $40 extra por cheque). Si prefieres recibir todo tu dinero cada quincena y quedar cerca de $0 en abril, ingresa tus créditos exactos en el Paso 3 y verifica tu proyección en octubre.',
        ],
      },
      {
        h2: 'El error de los dos empleos (Casilla 2c) explicado en 30 segundos',
        parrafos: [
          'Supongamos que tienes dos trabajos de $30,000 cada uno ($60,000 anuales). Si entregas dos W-4 como Soltero sin marcar el Paso 2, cada empresa asume que ganas solo $30,000 al año y te descuenta la deducción estándar de $16,100 dos veces. Al juntar ambos W-2 en tu 1040, el IRS solo permite una deducción de $16,100 y te cobra impuestos sobre los $16,100 que quedaron sin retener.',
          'Marcar la Casilla 2(c) en ambos trabajos divide la deducción y los tramos exactamente a la mitad, eliminando casi por completo las sorpresas de saldo a pagar.',
        ],
      },
      {
        h2: 'Cuándo conviene revisar tu W-4 a mitad de año',
        parrafos: [
          'Revisa tu talón de pago de julio o agosto cada vez que ocurra un cambio importante: matrimonio, divorcio, nacimiento de un hijo, un hijo que cumple 17 años, un segundo empleo o un aumento salarial significativo.',
          'Toma tu "Federal Income Tax YTD" (impuesto federal retenido acumulado), proyecta cuánto llevarás al 31 de diciembre y compáralo con nuestra calculadora de Reembolso 2027 para corregir el rumbo a tiempo.',
        ],
      },
    ],
    cuandoEsperarOCambiar:
      'Nunca escribas "EXEMPT" en el W-4 salvo que hayas tenido $0 de impuesto federal el año anterior Y esperes tener $0 este año: usarlo indebidamente genera multas e intereses del IRS.',
    faqs: [
      {
        q: '¿Si marco Soltero en el W-4 estando casado me multan?',
        a: 'No. Marcar "Single or Married filing separately" en el W-4 es una práctica común y legal para retener de forma más conservadora cuando ambos cónyuges trabajan; al declarar en abril siguen presentando como Casados en Conjunto.',
      },
      {
        q: '¿Cuánto retener extra en la línea 4(c) si quiero $1,000 más de reembolso?',
        a: 'Si cobras cada dos semanas (26 pagos al año), dividir $1,000 entre 26 equivale a poner $38 o $40 en la línea 4(c) desde enero.',
      },
      {
        q: '¿Cambiar mi W-4 afecta el impuesto total que le pago al IRS?',
        a: 'No cambia tu impuesto anual real; únicamente cambia cuándo lo pagas (en cada cheque durante el año versus en abril al presentar tu Formulario 1040).',
      },
    ],
    relacionadas: ['cuando-llega-mi-reembolso-2027', 'credito-tributario-hijos-2027', 'ley-path-fechas-2027'],
  },
];
