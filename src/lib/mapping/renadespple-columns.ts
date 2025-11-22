/**
 * Definición completa de las 82 columnas del formato RENADESPPLE
 * Basado en el archivo importacion.xlsx
 */

export interface RENADESPPLEColumn {
    index: number;
    key: string;
    label: string;
    sourceField?: string; // Campo del Excel PNP que mapea a esta columna
    defaultValue?: string | number;
    type: 'text' | 'number' | 'date' | 'catalog' | 'boolean';
    catalogKey?: string; // Llave del catálogo a usar para validación
    width?: string;
    editable?: boolean;
    required?: boolean;
}

export const RENADESPPLE_COLUMNS: RENADESPPLEColumn[] = [
    // Columna 1: Oficina Rena
    { index: 1, key: 'oficinaRena', label: '1', defaultValue: '01', type: 'text', width: '60px' },

    // Columnas 2-4: Datos Personales - Nombres
    { index: 2, key: 'apellidoPaterno', label: 'Apellido Paterno', sourceField: 'apellidoPaterno', type: 'text', width: '160px', required: true },
    { index: 3, key: 'apellidoMaterno', label: 'Apellido Materno', sourceField: 'apellidoMaterno', type: 'text', width: '160px', required: true },
    { index: 4, key: 'nombres', label: 'Nombres', sourceField: 'nombres', type: 'text', width: '180px', required: true },

    // Columna 5: Copiar (auxiliar)
    { index: 5, key: 'copiar', label: 'Copiar', defaultValue: '01', type: 'text', width: '60px' },

    // Columnas 6-10: Datos Personales - Info Básica
    { index: 6, key: 'sexo', label: 'Sexo', sourceField: 'sexo', type: 'catalog', catalogKey: 'sexo', width: '80px' },
    { index: 7, key: 'pais', label: 'País', sourceField: 'pais', type: 'catalog', catalogKey: 'pais', width: '120px' },
    { index: 8, key: 'departamentoNacimiento', label: 'Dpto. Nac.', type: 'text', width: '120px' },
    { index: 9, key: 'provinciaNacimiento', label: 'Prov. Nac.', type: 'text', width: '120px' },
    { index: 10, key: 'distritoNacimiento', label: 'Dist. Nac.', type: 'text', width: '120px' },

    // Columnas 11-13: Datos Personales - Fechas y Estado
    { index: 11, key: 'fechaNacimiento', label: 'F. Nacimiento', sourceField: 'fechaNacimiento', type: 'date', width: '110px' },
    { index: 12, key: 'gradoProfesional', label: 'Grado Prof.', type: 'text', width: '100px' },
    { index: 13, key: 'estadoCivil', label: 'Estado Civil', sourceField: 'estadoCivil', type: 'catalog', catalogKey: 'estadoCivil', width: '100px' },

    // Columnas 14-16: Identificación
    { index: 14, key: 'identificado', label: 'Identificado', type: 'text', width: '90px' },
    { index: 15, key: 'tipoDocumento', label: 'Tipo Doc', sourceField: 'tipoDocumentoIdentidad', type: 'catalog', catalogKey: 'tipoDocumento', width: '100px' },
    { index: 16, key: 'numeroDocumento', label: 'N° Documento', sourceField: 'numeroDocumentoIdentidad', type: 'text', width: '120px' },

    // Columnas 17-22: Datos de Padres
    { index: 17, key: 'apellidoPaternoPadre', label: 'Ap. Pat. Padre', type: 'text', width: '140px' },
    { index: 18, key: 'apellidoMaternoPadre', label: 'Ap. Mat. Padre', type: 'text', width: '140px' },
    { index: 19, key: 'nombresPadre', label: 'Nombres Padre', type: 'text', width: '140px' },
    { index: 20, key: 'apellidoPaternoMadre', label: 'Ap. Pat. Madre', type: 'text', width: '140px' },
    { index: 21, key: 'apellidoMaternoMadre', label: 'Ap. Mat. Madre', type: 'text', width: '140px' },
    { index: 22, key: 'nombresMadre', label: 'Nombres Madre', type: 'text', width: '140px' },

    // Columna 23: Observaciones
    { index: 23, key: 'observaciones', label: 'Observaciones', type: 'text', width: '200px' },

    // Columnas 24-26: UBIGEO de Detención
    { index: 24, key: 'departamentoDetencion', label: 'Dpto. Det.', sourceField: 'departamentoDetencion', type: 'catalog', catalogKey: 'departamento', width: '120px' },
    { index: 25, key: 'provinciaDetencion', label: 'Prov. Det.', sourceField: 'provinciaDetencion', type: 'catalog', catalogKey: 'provincia', width: '120px' },
    { index: 26, key: 'distritoDetencion', label: 'Dist. Det.', sourceField: 'distritoDetencion', type: 'catalog', catalogKey: 'distrito', width: '120px' },

    // Columnas 27-31: Detención - Info Principal
    { index: 27, key: 'delito', label: 'Delito', sourceField: 'tipoDelito', type: 'text', width: '240px' },
    { index: 28, key: 'fechaDetencion', label: 'F. Detención', sourceField: 'fechaDetencion', type: 'date', width: '110px' },
    { index: 29, key: 'edad', label: 'Edad', sourceField: 'edad', type: 'number', width: '60px' },
    { index: 30, key: 'motivoDetencion', label: 'Motivo Det.', sourceField: 'motivoDetencion', type: 'catalog', catalogKey: 'motivoDetencion', width: '140px' },
    { index: 31, key: 'dependenciaPolicial', label: 'Dep. Policial', sourceField: 'unidadPolicial', type: 'catalog', catalogKey: 'unidadPolicial', width: '220px' },

    // Columnas 32-39: Detención - Documentos Procedimentales
    { index: 32, key: 'tentativa', label: 'Tentativa', type: 'text', width: '80px' },
    { index: 33, key: 'numeroParte', label: 'N° Parte', type: 'text', width: '120px' },
    { index: 34, key: 'numeroAtestado', label: 'N° Atestado', type: 'text', width: '120px' },
    { index: 35, key: 'fechaAtestado', label: 'F. Atestado', type: 'date', width: '110px' },
    { index: 36, key: 'numeroOficio', label: 'N° Oficio', sourceField: 'numeroDocumento', type: 'text', width: '120px' },
    { index: 37, key: 'fechaOficio', label: 'F. Oficio', type: 'date', width: '110px' },
    { index: 38, key: 'situacionJuridica', label: 'Sit. Jurídica', type: 'text', width: '120px' },
    { index: 39, key: 'fechaLibertad', label: 'F. Libertad', sourceField: 'fechaLibertad', type: 'date', width: '110px' },

    // Columnas 40-53: Ministerio Público
    { index: 40, key: 'distritoFiscal', label: 'Distrito Fiscal', type: 'catalog', catalogKey: 'distritoFiscal', width: '140px' },
    { index: 41, key: 'dependenciaFiscalia', label: 'Dep. Fiscalía', type: 'catalog', catalogKey: 'dependenciaPolicial', width: '180px' },
    { index: 42, key: 'numeroDenuncia', label: 'N° Denuncia', type: 'text', width: '120px' },
    { index: 43, key: 'fechaRecepcion', label: 'F. Recepción', type: 'date', width: '110px' },
    { index: 44, key: 'accionTomada', label: 'Acción Tomada', type: 'text', width: '140px' },
    { index: 45, key: 'fechaAccionTomada', label: 'F. Acción', type: 'date', width: '110px' },
    { index: 46, key: 'situacionDetenido', label: 'Sit. Detenido', type: 'text', width: '140px' },
    { index: 47, key: 'fechaSituacionDetenido', label: 'F. Sit. Det.', type: 'date', width: '110px' },
    { index: 48, key: 'prisionPreventiva', label: 'Prisión Prev.', type: 'text', width: '100px' },
    { index: 49, key: 'fiscalResponsable', label: 'Fiscal Resp.', sourceField: 'nombreFiscalResponsable', type: 'text', width: '200px' },
    { index: 50, key: 'delitoFiscalia', label: 'Delito Fiscal', type: 'text', width: '200px' },
    { index: 51, key: 'juzgado1', label: 'Juzgado', type: 'text', width: '180px' },
    { index: 52, key: 'numeroExpediente1', label: 'N° Expediente', type: 'text', width: '120px' },
    { index: 53, key: 'accionTomada2', label: 'Acción', type: 'text', width: '120px' },

    // Columnas 54-61: Poder Judicial
    { index: 54, key: 'situacionJuridica2', label: 'Sit. Jurídica', type: 'text', width: '120px' },
    { index: 55, key: 'fecha1', label: 'Fecha', type: 'date', width: '110px' },
    { index: 56, key: 'situacionProcesal', label: 'Sit. Procesal', type: 'text', width: '140px' },
    { index: 57, key: 'juzgado2', label: 'Juzgado', type: 'text', width: '180px' },
    { index: 58, key: 'numeroExpediente2', label: 'N° Expediente', type: 'text', width: '120px' },
    { index: 59, key: 'penal', label: 'Penal', type: 'text', width: '100px' },
    { index: 60, key: 'fechaIngreso', label: 'F. Ingreso', type: 'date', width: '110px' },
    { index: 61, key: 'fechaEgreso1', label: 'F. Egreso', type: 'date', width: '110px' },

    // Columnas 62-82: INPE
    { index: 62, key: 'libertad', label: 'Libertad', type: 'text', width: '80px' },
    { index: 63, key: 'sentencia', label: 'Sentencia', type: 'text', width: '100px' },
    { index: 64, key: 'tipoLibertad', label: 'Tipo Libertad', sourceField: 'numeroActaLibertad', type: 'text', width: '140px' },
    { index: 65, key: 'penaBeneficio', label: 'Pena/Benef.', type: 'text', width: '120px' },
    { index: 66, key: 'desde', label: 'Desde', type: 'date', width: '110px' },
    { index: 67, key: 'hasta', label: 'Hasta', type: 'date', width: '110px' },
    { index: 68, key: 'autoridadJudicial', label: 'Autoridad Jud.', type: 'text', width: '160px' },
    { index: 69, key: 'penitenciario', label: 'Penitenciario', type: 'text', width: '160px' },
    { index: 70, key: 'fechaEgreso2', label: 'F. Egreso', type: 'date', width: '110px' },
    { index: 71, key: 'traslado1', label: 'Traslado', type: 'text', width: '100px' },
    { index: 72, key: 'fechaTraslado', label: 'F. Traslado', type: 'date', width: '110px' },
    { index: 73, key: 'traslado2', label: 'Traslado', type: 'text', width: '100px' },
    { index: 74, key: 'fuga', label: 'Fuga', type: 'text', width: '80px' },
    { index: 75, key: 'fechaFuga', label: 'F. Fuga', type: 'date', width: '110px' },
    { index: 76, key: 'fallece', label: 'Fallece', type: 'text', width: '80px' },
    { index: 77, key: 'fechaFallecimiento', label: 'F. Fallece', type: 'date', width: '110px' },
    { index: 78, key: 'extradicion', label: 'Extradición', type: 'text', width: '100px' },
    { index: 79, key: 'paisExtradicion', label: 'País Extrad.', type: 'text', width: '120px' },
    { index: 80, key: 'observaciones2', label: 'Observ.', type: 'text', width: '200px' },
    { index: 81, key: 'campo81', label: 'Campo 81', type: 'text', width: '100px' },
    { index: 82, key: 'campo82', label: 'Campo 82', type: 'text', width: '100px' },
];

/**
 * Helper para obtener columna por índice
 */
export function getColumnByIndex(index: number): RENADESPPLEColumn | undefined {
    return RENADESPPLE_COLUMNS.find(col => col.index === index);
}

/**
 * Helper para obtener columna por key
 */
export function getColumnByKey(key: string): RENADESPPLEColumn | undefined {
    return RENADESPPLE_COLUMNS.find(col => col.key === key);
}

/**
 * Obtener todas las columnas que mapean desde el archivo PNP
 */
export function getMappedColumns(): RENADESPPLEColumn[] {
    return RENADESPPLE_COLUMNS.filter(col => col.sourceField);
}

/**
 * Obtener todas las columnas vacías (sin mapeo)
 */
export function getEmptyColumns(): RENADESPPLEColumn[] {
    return RENADESPPLE_COLUMNS.filter(col => !col.sourceField && !col.defaultValue);
}
