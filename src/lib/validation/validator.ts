import { detainedPersonSchema, ValidationResult, ValidationError, DetainedPerson } from './schema';

// Re-exportar para uso en componentes
export type { ValidationResult, ValidationError, DetainedPerson };

// Interfaz para los catálogos
export interface Catalogs {
    delitos: string[];
    paises: string[];
    departamentos: string[];
    provincias: string[];
    distritos: string[];
    tiposDocumento: string[];
    estadosCiviles: string[];
    sexos: string[];
    unidadesPoliciales: string[];
    subUnidadesPnp: string[];
    modalidades: string[];
    motivosDetencion: string[];
    gradosInstruccion: string[];
    ubigeoFull?: {
        distrito: string;
        provincia: string;
        departamento: string;
        label: string;
    }[];
    // Mapas de códigos para exportación TXT
    codigosPaises?: Map<string, string>;
    codigosTiposDocumento?: Map<string, string>;
    codigosEstadosCiviles?: Map<string, string>;
    codigosSexos?: Map<string, string>;
    codigosUnidadesPoliciales?: Map<string, string>;
    codigosMotivoDetencion?: Map<string, string>;
    codigosDepartamentos?: Map<string, string>;
    codigosProvincias?: Map<string, string>;
    codigosDistritos?: Map<string, string>;
}

// Función auxiliar para normalizar texto (quitar tildes, trim, uppercase)
function normalizeText(text: string): string {
    return text
        .trim()
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""); // Elimina diacríticos (tildes)
}

// Función para validar si un valor existe en un catálogo (case-insensitive y sin tildes)
function validateCatalog(value: string | undefined, catalog: string[], fieldName: string): string | null {
    if (!value || value.trim() === '') return null;

    const normalizedValue = normalizeText(value);

    // 1. Búsqueda exacta normalizada
    const exactMatch = catalog.find(item => normalizeText(item) === normalizedValue);
    if (exactMatch) return null; // Es válido

    // 2. Fuzzy matching para sugerencias
    const matchingScore = catalog.map(item => {
        const itemNorm = normalizeText(item);
        if (itemNorm === normalizedValue) return { item, score: 100 };
        if (itemNorm.includes(normalizedValue)) return { item, score: 80 };
        if (normalizedValue.includes(itemNorm)) return { item, score: 70 };

        const prefix = normalizedValue.substring(0, Math.min(5, normalizedValue.length));
        if (itemNorm.startsWith(prefix)) return { item, score: 60 };

        return { item, score: 0 };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

    const suggestions = matchingScore.slice(0, 3).map(x => x.item);
    if (suggestions.length > 0) {
        return `"${value}" no existe. Sugerencias: ${suggestions.slice(0, 2).join(', ')}${suggestions.length > 2 ? '...' : ''}`;
    }
    return `"${value}" no existe en ${fieldName}`;
}

// VALORES ESTÁTICOS DE RESPALDO (FALLBACK)
// Estos valores aseguran que la validación funcione incluso si la BD falla
const ESTADOS_CIVILES_VALIDOS = [
    'NO ESPECIFICA',
    'SOLTERO(A)',
    'CASADO(A)',
    'VIUDO',
    'DIVORCIADO',
    'CONVIVIENTE'
];

const MOTIVOS_DETENCION_VALIDOS = [
    'NO ESPECIFICA',
    'MANDATO JUDICIAL',
    'RQ',
    'FLAGRANCIA',
    'DETENCION PRELIMINAR',
    'OTROS'
];

// Lista completa de los 25 departamentos del Perú
const DEPARTAMENTOS_PERU = [
    'AMAZONAS', 'ÁNCASH', 'APURÍMAC', 'AREQUIPA', 'AYACUCHO',
    'CAJAMARCA', 'CALLAO', 'CUSCO', 'HUANCAVELICA', 'HUÁNUCO',
    'ICA', 'JUNÍN', 'LA LIBERTAD', 'LAMBAYEQUE', 'LIMA',
    'LORETO', 'MADRE DE DIOS', 'MOQUEGUA', 'PASCO', 'PIURA',
    'PUNO', 'SAN MARTÍN', 'TACNA', 'TUMBES', 'UCAYALI'
];

// Validación flexible de UBIGEO: solo verifica formato básico
function validateUbigeoField(value: string | undefined, fieldType: 'departamento' | 'provincia' | 'distrito'): string | null {
    if (!value || value.trim() === '') return null; // Opcional

    const val = value.trim().toUpperCase();

    // Para departamento: validar contra lista oficial
    if (fieldType === 'departamento') {
        const normalized = normalizeText(val);
        const found = DEPARTAMENTOS_PERU.some(d => normalizeText(d) === normalized);
        if (!found) {
            const suggestions = DEPARTAMENTOS_PERU.filter(d =>
                normalizeText(d).includes(normalized.substring(0, 3))
            ).slice(0, 2);
            if (suggestions.length > 0) {
                return `"${value}" no es un departamento válido. ¿Quisiste decir: ${suggestions.join(', ')}?`;
            }
            return `"${value}" no es un departamento del Perú`;
        }
        return null;
    }

    // Para provincia/distrito: validación básica (solo requiere texto)
    if (val.length < 2) {
        return `${fieldType === 'provincia' ? 'Provincia' : 'Distrito'} muy corto`;
    }
    if (/\d{5,}/.test(val)) {
        return 'No debe ser un código numérico';
    }

    return null; // Válido
}

export function validateData(data: any[], catalogs?: Catalogs | null): ValidationResult[] {
    return data.map((row, index) => {
        const getString = (keys: string[]): string => {
            for (const key of keys) {
                if (row[key] !== undefined && row[key] !== null) {
                    return String(row[key]).trim();
                }
            }
            return '';
        };

        // Normalización inicial de datos (compatible con Excel PNP original Y datos transformados)
        const normalizedRow: DetainedPerson = {
            // Campos con valores por defecto RENADESPPLE
            oficinaRena: row.oficinaRena || getString(['oficinaRena']) || '01',
            copiar: row.copiar || getString(['copiar']) || '01',

            // Campos del PNP - buscar en múltiples formatos (Excel original y transformado)
            n: getString(['N°', 'n']),
            apellidoPaterno: getString(['APELLIDO PATERNO', 'apellidoPaterno']),
            apellidoMaterno: getString(['APELLIDO MATERNO', 'apellidoMaterno']),
            nombres: getString(['NOMBRE', 'NOMBRES', 'nombres']),
            tipoDocumentoIdentidad: getString(['TIPO DE DOCUMENTO DE IDENTIDAD', 'tipoDocumentoIdentidad', 'tipoDocumento']),
            numeroDocumentoIdentidad: getString(['N° DE DCUMENT DE IDENTIDAD', 'N° DE DOCUMENTO DE IDENTIDAD', 'numeroDocumentoIdentidad', 'numeroDocumento']),
            sexo: getString(['SEXO', 'sexo']),
            edad: getString(['EDAD', 'edad']),
            pais: getString(['PAIS', 'pais']),
            unidadPolicial: getString(['UNIDAD POLICIAL  ', 'UNIDAD POLICIAL', 'unidadPolicial', 'dependenciaPolicial']),
            departamentoDetencion: getString(['DEPARTAMENTO DE LA DETENCION', 'departamentoDetencion']),
            provinciaDetencion: getString(['PROVINCIA DE DETENCION', 'provinciaDetencion']),
            distritoDetencion: getString(['DISTRITO DE DETENCION', 'distritoDetencion']),
            fechaNacimiento: getString(['FECHA DE NACIMIENTO', 'fechaNacimiento']),
            estadoCivil: getString(['ESTADO CIVIL', 'estadoCivil']),
            tipoDocumento: getString(['TIPO DE DOCUMENTO', 'tipoDocumento', 'tipoDocumentoIdentidad']),
            numeroDocumento: getString(['N° DOCUMENTO', 'numeroDocumento', 'numeroDocumentoIdentidad']),
            numeroInforme: getString(['N° DE INFORME', 'numeroInforme']),
            tipoDelito: getString(['TIPO DELITO', 'tipoDelito', 'delito']),
            subTipoDelito: getString(['SUB TIPO DELITO', 'subTipoDelito']),
            modalidad: getString(['MODALIDAD', 'modalidad']),
            fechaDetencion: getString(['FECHA DE DETENCION', 'fechaDetencion']),
            motivoDetencion: getString(['MOTIVO DE DETENCION', 'motivoDetencion']),
            unidadPnpInterviniente: getString(['SUB UNIDAD PNP INTERVINIENTE', 'unidadPnpInterviniente']),
            nombreSubUnidad: getString(['NOMBRE DE LA SUB UNIDAD', 'nombreSubUnidad']),
            nombreFiscalResponsable: getString(['NOMBRE DE FISCAL RESPONSABLE', 'nombreFiscalResponsable', 'fiscalResponsable']),
            numeroActaLibertad: getString(['N° DE ACTA DE LIBERTAD', 'numeroActaLibertad', 'tipoLibertad']),
            fechaLibertad: getString(['FECHA DE LIBERTAD', 'fechaLibertad']),
        };

        const result = detainedPersonSchema.safeParse(normalizedRow);
        const catalogErrors: ValidationError[] = [];

        // Preparar catálogos combinando dinámicos y estáticos (UNION para máxima seguridad)
        const finalCatalogs = {
            tiposDocumento: catalogs?.tiposDocumento || [],
            paises: catalogs?.paises || [],
            unidadesPoliciales: catalogs?.unidadesPoliciales || [],
            departamentos: catalogs?.departamentos || [],
            provincias: catalogs?.provincias || [],
            distritos: catalogs?.distritos || [],
            delitos: catalogs?.delitos || [],
            modalidades: catalogs?.modalidades || [],
            subUnidadesPnp: catalogs?.subUnidadesPnp || [],
            // FUSIONAR: Usar tanto lo que venga de la BD como lo que sabemos que es válido fijo
            estadosCiviles: [...(catalogs?.estadosCiviles || []), ...ESTADOS_CIVILES_VALIDOS],
            motivosDetencion: [...(catalogs?.motivosDetencion || []), ...MOTIVOS_DETENCION_VALIDOS],
        };

        const catalogValidations = [
            { value: normalizedRow.tipoDocumentoIdentidad, catalog: finalCatalogs.tiposDocumento, field: 'tipoDocumentoIdentidad', name: 'Tipos de Documento' },
            { value: normalizedRow.pais, catalog: finalCatalogs.paises, field: 'pais', name: 'Países' },
            { value: normalizedRow.unidadPolicial, catalog: finalCatalogs.unidadesPoliciales, field: 'unidadPolicial', name: 'Unidades Policiales' },
            // UBIGEO: Validación con BD completa
            { value: normalizedRow.departamentoDetencion, catalog: finalCatalogs.departamentos, field: 'departamentoDetencion', name: 'Departamentos' },
            { value: normalizedRow.provinciaDetencion, catalog: finalCatalogs.provincias, field: 'provinciaDetencion', name: 'Provincias' },
            { value: normalizedRow.distritoDetencion, catalog: finalCatalogs.distritos, field: 'distritoDetencion', name: 'Distritos' },
            { value: normalizedRow.estadoCivil, catalog: finalCatalogs.estadosCiviles, field: 'estadoCivil', name: 'Estados Civiles' },
            // Sexo se maneja aparte abajo
            // NOTA: tipoDelito y subTipoDelito NO se validan contra catálogos (campos libres)
            { value: normalizedRow.modalidad, catalog: finalCatalogs.modalidades, field: 'modalidad', name: 'Modalidades' },
            { value: normalizedRow.motivoDetencion, catalog: finalCatalogs.motivosDetencion, field: 'motivoDetencion', name: 'Motivos de Detención' },
            { value: normalizedRow.nombreSubUnidad, catalog: finalCatalogs.subUnidadesPnp, field: 'nombreSubUnidad', name: 'Sub Unidades PNP' },
        ];

        // Validación especial para SEXO
        const sexoVal = (normalizedRow.sexo || '').trim().toUpperCase();
        let normalizedSexo = sexoVal;
        if (sexoVal === 'FEMENINO') normalizedSexo = 'F';
        if (sexoVal === 'MASCULINO') normalizedSexo = 'M';

        // Actualizar el valor normalizado
        normalizedRow.sexo = normalizedSexo;

        if (normalizedSexo && !['F', 'M'].includes(normalizedSexo)) {
            catalogErrors.push({
                row: index,
                field: 'sexo',
                message: `Sexo inválido: '${sexoVal}'. Debe ser F o M.`,
                type: 'catalog'
            });
        }

        // Validación y normalización especial para ESTADO CIVIL
        if (normalizedRow.estadoCivil) {
            const original = normalizedRow.estadoCivil;
            const ec = normalizeText(normalizedRow.estadoCivil);
            // Mapeo de valores comunes a valores del catálogo
            if (ec === 'SOLTERO' || ec === 'SOLTERA') normalizedRow.estadoCivil = 'SOLTERO(A)';
            else if (ec === 'CASADO' || ec === 'CASADA') normalizedRow.estadoCivil = 'CASADO(A)';
            else if (ec === 'VIUDO' || ec === 'VIUDA') normalizedRow.estadoCivil = 'VIUDO';
            else if (ec === 'DIVORCIADO' || ec === 'DIVORCIADA') normalizedRow.estadoCivil = 'DIVORCIADO';
            else if (ec === 'CONVIVIENTE') normalizedRow.estadoCivil = 'CONVIVIENTE';

            if (original !== normalizedRow.estadoCivil) {
                console.log(`Normalizado Estado Civil: ${original} -> ${normalizedRow.estadoCivil}`);
            }
        }

        // Validación y normalización especial para MOTIVO DE DETENCIÓN
        if (normalizedRow.motivoDetencion) {
            const md = normalizeText(normalizedRow.motivoDetencion);
            // Mapeo de valores comunes
            if (md.includes('MANDATO') || md.includes('JUDICIAL')) normalizedRow.motivoDetencion = 'MANDATO JUDICIAL';
            else if (md === 'RQ' || md.includes('REQUISITORIA')) normalizedRow.motivoDetencion = 'RQ';
            else if (md.includes('FLAGRANCIA')) normalizedRow.motivoDetencion = 'FLAGRANCIA';
            else if (md.includes('PRELIMINAR')) normalizedRow.motivoDetencion = 'DETENCION PRELIMINAR';
            else if (md.includes('OTRO')) normalizedRow.motivoDetencion = 'OTROS';
        }

        // Validaciones genéricas de catálogo
        catalogValidations.forEach(({ value, catalog, field, name }) => {
            // Solo validar si el catálogo tiene datos
            if (catalog.length > 0) {
                // --- BYPASS DE SEGURIDAD (WHITELIST) ---
                // Si el valor ya es exactamente uno de los permitidos, lo damos por válido
                // sin pasar por la lógica de búsqueda del catálogo.
                if (field === 'estadoCivil' && ESTADOS_CIVILES_VALIDOS.includes(value as string)) {
                    return; // ¡ES VÁLIDO! No hacer nada más.
                }
                if (field === 'motivoDetencion' && MOTIVOS_DETENCION_VALIDOS.includes(value as string)) {
                    return; // ¡ES VÁLIDO! No hacer nada más.
                }
                // ---------------------------------------

                const error = validateCatalog(value, catalog, name);
                if (error) {
                    catalogErrors.push({
                        row: index,
                        field,
                        message: error,
                        type: 'catalog',
                    });
                }
            }
        });

        // NOTA: Validación de UBIGEO ahora se realiza en catalogValidations arriba

        const allErrors = [...(result.success ? [] : result.error.issues.map((err) => ({
            row: index,
            field: err.path.join('.'),
            message: err.message,
            type: 'schema' as const,
        }))), ...catalogErrors];

        // FILTRO FINAL DE SEGURIDAD (NUCLEAR OPTION)
        // Si el valor es válido según nuestra whitelist, eliminamos CUALQUIER error que se haya generado
        // (ya sea por schema, catálogo o lo que sea).
        const finalErrors = allErrors.filter(err => {
            if (err.field === 'estadoCivil' && ESTADOS_CIVILES_VALIDOS.includes(normalizedRow.estadoCivil || '')) return false;
            if (err.field === 'motivoDetencion' && MOTIVOS_DETENCION_VALIDOS.includes(normalizedRow.motivoDetencion || '')) return false;
            return true;
        });

        return {
            valid: finalErrors.length === 0,
            data: normalizedRow,
            errors: finalErrors,
            rowIndex: index,
        };
    });
}
