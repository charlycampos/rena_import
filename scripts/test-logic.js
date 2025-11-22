function normalizeText(text) {
    return text
        .trim()
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

const ESTADOS_CIVILES_VALIDOS = [
    'NO ESPECIFICA',
    'SOLTERO(A)',
    'CASADO(A)',
    'VIUDO',
    'DIVORCIADO',
    'CONVIVIENTE'
];

const valor = "SOLTERO(A)";
const normalizedValue = normalizeText(valor);

console.log(`Valor: "${valor}"`);
console.log(`Normalizado: "${normalizedValue}"`);

const catalog = [...ESTADOS_CIVILES_VALIDOS];
console.log('Catálogo:', catalog);

const match = catalog.find(item => normalizeText(item) === normalizedValue);

if (match) {
    console.log("✅ ENCONTRADO:", match);
} else {
    console.log("❌ NO ENCONTRADO");
    // Debug profundo
    catalog.forEach(item => {
        console.log(`Comparando "${normalizeText(item)}" === "${normalizedValue}" -> ${normalizeText(item) === normalizedValue}`);
    });
}
