import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Tablas de usuarios y datos principales
export const users = sqliteTable("users", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name"),
    email: text("email").unique(),
    role: text("role").default("user"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============= CATÁLOGOS MAESTROS =============

// Catálogo de Delitos (1530 registros)
export const catalogDelitos = sqliteTable("catalog_delitos", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Países
export const catalogPais = sqliteTable("catalog_pais", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Departamentos
export const catalogDepartamento = sqliteTable("catalog_departamento", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Provincias
export const catalogProvincia = sqliteTable("catalog_provincia", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull(),
    departamentoId: integer("departamento_id"),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Distritos
export const catalogDistrito = sqliteTable("catalog_distrito", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull(),
    provinciaId: integer("provincia_id"),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Tipos de Documento
export const catalogTipoDocumento = sqliteTable("catalog_tipo_documento", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Estado Civil
export const catalogEstadoCivil = sqliteTable("catalog_estado_civil", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Sexo
export const catalogSexo = sqliteTable("catalog_sexo", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Unidades Policiales
export const catalogUnidadPolicial = sqliteTable("catalog_unidad_policial", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Sub Unidades PNP
export const catalogSubUnidadPnp = sqliteTable("catalog_sub_unidad_pnp", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    unidadPolicialId: integer("unidad_policial_id"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Modalidades
export const catalogModalidad = sqliteTable("catalog_modalidad", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Motivos de Detención
export const catalogMotivoDetencion = sqliteTable("catalog_motivo_detencion", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Establecimientos Penitenciarios
export const catalogEstablecimientoPenitenciario = sqliteTable("catalog_establecimiento_penitenciario", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    ubicacion: text("ubicacion"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Dependencias Policiales
export const catalogDependenciaPolicial = sqliteTable("catalog_dependencia_policial", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Distritos Judiciales
export const catalogDistritoJudicial = sqliteTable("catalog_distrito_judicial", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Distritos Fiscales
export const catalogDistritoFiscal = sqliteTable("catalog_distrito_fiscal", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo"),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Fiscalías
export const catalogFiscalias = sqliteTable("catalog_fiscalias", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull(),
    distritoFiscal: text("distrito_fiscal"),
    codigo: integer("codigo").notNull(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Juzgados
export const catalogJuzgados = sqliteTable("catalog_juzgados", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull(),
    distritoFiscal: text("distrito_fiscal"),
    abreviado: text("abreviado"),
    codigo: integer("codigo").notNull(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Oficinas RENADESPPLE
export const catalogOficinaRenadespple = sqliteTable("catalog_oficina_renadespple", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: integer("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Grado de Instrucción
export const catalogGradoInstruccion = sqliteTable("catalog_grado_instruccion", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Acciones Tomadas por el MP
export const catalogAccionesTomadasMP = sqliteTable("catalog_acciones_tomadas_mp", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Tipos de Libertad
export const catalogTiposLibertad = sqliteTable("catalog_tipos_libertad", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Situación Jurídica MP
export const catalogSituacionJuridicaMP = sqliteTable("catalog_situacion_juridica_mp", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Situación Detenido MP
export const catalogSituacionDetenidoMP = sqliteTable("catalog_situacion_detenido_mp", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Situación Jurídica PJ
export const catalogSituacionJuridicaPJ = sqliteTable("catalog_situacion_juridica_pj", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Situación Procesal PJ
export const catalogSituacionProcesalPJ = sqliteTable("catalog_situacion_procesal_pj", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Catálogo de Beneficio Penitenciario
export const catalogBeneficioPenitenciario = sqliteTable("catalog_beneficio_penitenciario", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    nombre: text("nombre").notNull().unique(),
    codigo: text("codigo").notNull().unique(),
    activo: integer("activo", { mode: "boolean" }).default(true),
});

// Tabla de Personas Detenidas (datos reales importados)
export const detainedPersons = sqliteTable("detained_persons", {
    id: integer("id").primaryKey({ autoIncrement: true }),

    // Datos personales
    apellidoPaterno: text("apellido_paterno").notNull(),
    apellidoMaterno: text("apellido_materno").notNull(),
    nombres: text("nombres").notNull(),
    numeroDocumentoIdentidad: text("numero_documento_identidad").notNull(),
    tipoDocumentoId: integer("tipo_documento_id"),
    sexoId: integer("sexo_id"),
    edad: text("edad"),
    paisId: integer("pais_id"),
    fechaNacimiento: text("fecha_nacimiento"),
    estadoCivilId: integer("estado_civil_id"),

    // Datos de detención
    fechaDetencion: text("fecha_detencion").notNull(),
    unidadPolicialId: integer("unidad_policial_id"),
    departamentoId: integer("departamento_id"),
    provinciaId: integer("provincia_id"),
    distritoId: integer("distrito_id"),
    motivoDetencionId: integer("motivo_detencion_id"),

    // Datos del delito
    delitoId: integer("delito_id"),
    modalidadId: integer("modalidad_id"),

    // Datos procedimentales
    numeroDocumento: text("numero_documento"),
    numeroInforme: text("numero_informe"),
    subUnidadPnpId: integer("sub_unidad_pnp_id"),
    nombreFiscalResponsable: text("nombre_fiscal_responsable"),
    numeroActaLibertad: text("numero_acta_libertad"),
    fechaLibertad: text("fecha_libertad"),

    // Metadata
    importedAt: integer("imported_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
    importedBy: integer("imported_by"),
    archivoOrigen: text("archivo_origen"),
});
