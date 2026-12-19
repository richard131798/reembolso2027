import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { calcularReembolsoIRS2027, type EstadoCivil, type TipoIdentificacion } from './irs-es-2027';

export const SITE_MCP_QUERIES: string[] = [
  `Calcular reembolso federal de impuestos IRS 2027 en español con ${SITE.name}`,
  `Consultar deducción estándar IRS 2027, Crédito Tributario por Hijos ($2,200) y fechas Ley PATH`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calcular_reembolso_irs_2027',
    description:
      'Calcula el reembolso federal estimado del IRS para la temporada 2027 (Año Fiscal 2026) en español, incluyendo deducción estándar, tramos federales, Crédito por Hijos ($2,200 / ACTC $1,700), deducción de horas extras/propinas, EITC, elegibilidad ITIN vs SSN y alerta de retención Ley PATH.',
    inputSchema: {
      type: 'object',
      properties: {
        estadoCivil: {
          type: 'string',
          enum: ['soltero', 'casado_conjunto', 'cabeza_familia', 'casado_separado'],
          description: 'Estado civil tributario: soltero, casado_conjunto, cabeza_familia o casado_separado.',
        },
        ingresoBruto: {
          type: 'number',
          description: 'Ingreso bruto anual W-2 en dólares (USD).',
        },
        impuestoRetenido: {
          type: 'number',
          description: 'Impuesto federal retenido en la Casilla 2 del W-2 (USD).',
        },
        hijosMenores17: {
          type: 'number',
          description: 'Número de hijos menores de 17 años (0 a 8).',
        },
        otrosDependientes: {
          type: 'number',
          description: 'Número de otros dependientes calificables para ODC de $500 (0 a 8).',
        },
        horasExtrasPropinas: {
          type: 'number',
          description: 'Monto anual de prima de horas extras y propinas calificadas (USD).',
        },
        aportesRetiroHsa: {
          type: 'number',
          description: 'Aportes pre-impuestos a 401(k) o HSA (USD).',
        },
        tipoId: {
          type: 'string',
          enum: ['ssn', 'itin'],
          description: 'Identificación fiscal del declarante e hijos: ssn o itin.',
        },
      },
      required: ['estadoCivil', 'ingresoBruto', 'impuestoRetenido'],
    },
    handler: async (args: Record<string, unknown>) => {
      const res = calcularReembolsoIRS2027({
        estadoCivil: (String(args.estadoCivil || 'soltero') as EstadoCivil),
        ingresoBruto: Number(args.ingresoBruto || 50000),
        impuestoRetenido: Number(args.impuestoRetenido || 4500),
        hijosMenores17: Number(args.hijosMenores17 || 0),
        otrosDependientes: Number(args.otrosDependientes || 0),
        horasExtrasPropinas: Number(args.horasExtrasPropinas || 0),
        aportesRetiroHsa: Number(args.aportesRetiroHsa || 0),
        tipoId: (String(args.tipoId || 'ssn') as TipoIdentificacion),
      });
      return {
        ...res,
        fuenteOficial: 'https://www.irs.gov/es',
        urlCalculadora: `${SITE.url}/?estado=${res.estadoCivil}&ingreso=${res.ingresoBruto}&hijos=${Number(args.hijosMenores17 || 0)}#calculadora`,
      };
    },
  },
];
