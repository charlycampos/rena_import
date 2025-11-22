import { z } from 'zod';

// Validador personalizado para nombres (sin números ni caracteres especiales)
const nameValidator = z.string()
    .min(1, "Este campo es obligatorio")
    .refine(
        (val) => !/[0-9()[\]{}]/.test(val),
        "No debe contener números ni paréntesis"
    );

// Validador de fechas flexible
const dateValidator = z.string().optional();

/**
 * Schema completo con las 82 columnas del formato RENADESPPLE
 * Mantiene compatibilidad con campos del sistema PNP original
 */
export const detainedPersonRENADESPPLESchema = z.object({
    // Columna 1: Oficina Rena
    oficinaRena: z.string().optional().default('01'),

    // Columnas 2-4: Nombres (OBLIGATORIOS)
    apellidoPaterno: nameValidator,
    apellidoMaterno: nameValidator,
    nombres: nameValidator,

    // Columna 5: Copiar
    copiar: z.string().optional().default('01'),

    // Columnas 6-16: Datos Personales
    sexo: z.string().optional(),
    pais: z.string().optional(),
    departamentoNacimiento: z.string().optional(),
    provinciaNacimiento: z.string().optional(),
    distritoNacimiento: z.string().optional(),
    fechaNacimiento: dateValidator,
    gradoProfesional: z.string().optional(),
    estadoCivil: z.string().optional(),
    identificado: z.string().optional(),
    tipoDocumentoIdentidad: z.string().optional(),
    numeroDocumentoIdentidad: z.string().optional(),

    // Columnas 17-22: Datos de Padres
    apellidoPaternoPadre: z.string().optional(),
    apellidoMaternoPadre: z.string().optional(),
    nombresPadre: z.string().optional(),
    apellidoPaternoMadre: z.string().optional(),
    apellidoMaternoMadre: z.string().optional(),
    nombresMadre: z.string().optional(),

    // Columna 23: Observaciones
    observaciones: z.string().optional(),

    // Columnas 24-26: UBIGEO Detención
    departamentoDetencion: z.string().optional(),
    provinciaDetencion: z.string().optional(),
    distritoDetencion: z.string().optional(),

    // Columnas 27-31: Detención Principal
    tipoDelito: z.string().optional(),
    subTipoDelito: z.string().optional(),
    fechaDetencion: z.string().min(1, "La fecha de detención es obligatoria"),
    edad: z.string().optional(),
    motivoDetencion: z.string().optional(),
    unidadPolicial: z.string().optional(),

    // Columnas 32-39: Documentos Procedimentales
    tentativa: z.string().optional(),
    numeroParte: z.string().optional(),
    numeroAtestado: z.string().optional(),
    fechaAtestado: z.string().optional(),
    numeroOficio: z.string().optional(),
    fechaOficio: z.string().optional(),
    situacionJuridica: z.string().optional(),
    fechaLibertad: dateValidator,

    // Columnas 40-53: Ministerio Público
    distritoFiscal: z.string().optional(),
    dependenciaFiscalia: z.string().optional(),
    numeroDenuncia: z.string().optional(),
    fechaRecepcion: z.string().optional(),
    accionTomada: z.string().optional(),
    fechaAccionTomada: z.string().optional(),
    situacionDetenido: z.string().optional(),
    fechaSituacionDetenido: z.string().optional(),
    prisionPreventiva: z.string().optional(),
    nombreFiscalResponsable: z.string().optional(),
    delitoFiscalia: z.string().optional(),
    juzgado1: z.string().optional(),
    numeroExpediente1: z.string().optional(),
    accionTomada2: z.string().optional(),

    // Columnas 54-61: Poder Judicial
    situacionJuridica2: z.string().optional(),
    fecha1: z.string().optional(),
    situacionProcesal: z.string().optional(),
    juzgado2: z.string().optional(),
    numeroExpediente2: z.string().optional(),
    penal: z.string().optional(),
    fechaIngreso: z.string().optional(),
    fechaEgreso1: z.string().optional(),

    // Columnas 62-82: INPE
    libertad: z.string().optional(),
    sentencia: z.string().optional(),
    tipoLibertad: z.string().optional(),
    numeroActaLibertad: z.string().optional(),
    penaBeneficio: z.string().optional(),
    desde: z.string().optional(),
    hasta: z.string().optional(),
    autoridadJudicial: z.string().optional(),
    penitenciario: z.string().optional(),
    fechaEgreso2: z.string().optional(),
    traslado1: z.string().optional(),
    fechaTraslado: z.string().optional(),
    traslado2: z.string().optional(),
    fuga: z.string().optional(),
    fechaFuga: z.string().optional(),
    fallece: z.string().optional(),
    fechaFallecimiento: z.string().optional(),
    extradicion: z.string().optional(),
    paisExtradicion: z.string().optional(),
    observaciones2: z.string().optional(),
    campo81: z.string().optional(),
    campo82: z.string().optional(),

    // Campos adicionales del sistema PNP original (para compatibilidad)
    n: z.string().optional(),
    modalidad: z.string().optional(),
    nombreSubUnidad: z.string().optional(),
    numeroInforme: z.string().optional(),
    unidadPnpInterviniente: z.string().optional(),
    tipoDocumento: z.string().optional(),
    numeroDocumento: z.string().optional(),
});

export type DetainedPersonRENADESPPLE = z.infer<typeof detainedPersonRENADESPPLESchema>;

// Mantener el schema original para compatibilidad
export const detainedPersonSchema = detainedPersonRENADESPPLESchema;
export type DetainedPerson = DetainedPersonRENADESPPLE;

export interface ValidationError {
    row: number;
    field: string;
    message: string;
    type: 'schema' | 'catalog';
}

export interface ValidationResult {
    valid: boolean;
    data: DetainedPerson;
    errors: ValidationError[];
    rowIndex: number;
}
