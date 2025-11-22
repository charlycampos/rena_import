// Mapa de relaciones: Tipo Delito → Modalidades válidas
// Generado automáticamente desde archivoPNP.xlsx

export const DELITO_MODALIDAD_MAP: Record<string, string[]> = {
  "D.C.PATRIMONIO": [
    "HURTO",
    "HURTO AGRAVADO",
    "HURTO SIMPLE",
    "RECEPTACION",
    "ROBO",
    "ROBO AGRAVADO"
  ],
  "D.C.LA.ADMINISTRACION.PUBLICA": [
    "DESOBEDIENCIA O RESISTENCIA A LA AUTORIDAD",
    "INCUMPLIMIENTO DE MEDIDA DE PROTECCION",
    "OSTENTACION DE DISTINTIVOS DE FUNCION O CARGOS QUE NO EJERCE",
    "VIOLENCIA Y RESISTENCIA A LA AUTORIDAD"
  ],
  "D.C.LA.SEGURIDAD.PUBLICA": [
    "CONDUCCION EN ESTADO DE EBRIEDAD O DROGADICCION",
    "FABRICACION, SUMINISTRO O TENENCIA DE MATERIALES PELIGROSOS (ARMAS, EXPLOSIVOS)",
    "TRAFICO ILICITO DE MIGRANTES"
  ],
  "D.C.V.C.S.": [
    "HOMICIDIO SIMPLE",
    "LESIONES GRAVES",
    "LESIONES LEVES POR VIOLENCIA FAMILIAR"
  ],
  "D.C.LA.SALUD.PUBLICA": [
    "MICROCOMERCIALIZACION O MICROPRODUCCION",
    "TRAFICO ILICITO DE DROGAS",
    "VIOLACION DE LAS MEDIDAS SANITARIAS"
  ],
  "LEY.Nº.30364": [
    "VIOLENCIA FISCA Y PSICOLOGICA",
    "VIOLENCIA FISICA"
  ],
  "D.C.LIBERTAD": [
    "ACTOS CONTRA EL PUDOR DE MENORES",
    "VIOLACION SEXUAL DE MENOR DE 14 AÑOS"
  ],
  "D.AMBIENTALES": [
    "TALA ILEGAL"
  ],
  "D.TRIBUTARIOS": [
    "COMERCIO CLANDESTINO"
  ],
  "D.C.LA.FE.PUBLICA": [
    "FALSIFICACION DE DOCUMENTOS"
  ]
};

// Función helper para obtener modalidades de un delito
export function getModalidadesForDelito(tipoDelito: string): string[] {
  if (!tipoDelito) return [];

  // Buscar exacto
  if (DELITO_MODALIDAD_MAP[tipoDelito]) {
    return DELITO_MODALIDAD_MAP[tipoDelito];
  }

  // Buscar case-insensitive
  const delitoNorm = tipoDelito.trim().toUpperCase();
  for (const [delito, modalidades] of Object.entries(DELITO_MODALIDAD_MAP)) {
    if (delito.toUpperCase() === delitoNorm) {
      return modalidades;
    }
  }

  return [];
}

// Validar si una modalidad es válida para un delito
export function isModalidadValidForDelito(tipoDelito: string, modalidad: string): boolean {
  const validModalidades = getModalidadesForDelito(tipoDelito);
  const modalidadNorm = modalidad.trim().toUpperCase();

  return validModalidades.some(m => m.toUpperCase() === modalidadNorm);
}
