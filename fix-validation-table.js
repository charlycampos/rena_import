// Script simple para repar fix the validation-table.tsx file
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'validation-table.tsx');

// Leer archivo
let content = fs.readFileSync(filePath, 'utf-8');

// Encontrar la línea 214 que empieza con "    const columns = [\\n"
// y reemplazarla con todo el bloque hasta "];

// Patrón: buscar desde "const columns" hasta el cierre "];"
const pattern = /    const columns = \[\\n.*?\\n\];/s;

const replacement = `    const columns = [
        { key: 'oficinaRena', label: 'Oficina', width: '70px' },
        { key: 'apellidoPaterno', label: 'Apellido Paterno', width: '150px' },
        { key: 'apellidoMaterno', label: 'Apellido Materno', width: '150px' },
        { key: 'nombres', label: 'Nombres', width: '180px' },
        { key: 'copiar', label: 'Copiar', width: '60px' },
        { key: 'sexo', label: 'Sexo', width: '80px' },
        { key: 'pais', label: 'País', width: '120px' },
        { key: 'departamentoNacimiento', label: 'Dpto. Nac.', width: '120px' },
        { key: 'provinciaNacimiento', label: 'Prov. Nac.', width: '120px' },
        { key: 'distritoNacimiento', label: 'Dist. Nac.', width: '120px' },
        { key: 'fechaNacimiento', label: 'F. Nacimiento', width: '110px' },
        { key: 'gradoProfesional', label: 'Grado Prof.', width: '100px' },
        { key: 'estadoCivil', label: 'Estado Civil', width: '100px' },
        { key: 'identificado', label: 'Identif.', width: '80px' },
        { key: 'tipoDocumentoIdentidad', label: 'Tipo Doc', width: '100px' },
        { key: 'numeroDocumentoIdentidad', label: 'N° Documento', width: '120px' },
        { key: 'apellidoPaternoPadre', label: 'Ap. Pat. Padre', width: '140px' },
        { key: 'apellidoMaternoPadre', label: 'Ap. Mat. Padre', width: '140px' },
        { key: 'nombresPadre', label: 'Nombres Padre', width: '140px' },
        { key: 'apellidoPaternoMadre', label: 'Ap. Pat. Madre', width: '140px' },
        { key: 'apellidoMaternoMadre', label: 'Ap. Mat. Madre', width: '140px' },
        { key: 'nombresMadre', label: 'Nombres Madre', width: '140px' },
        { key: 'observaciones', label: 'Observaciones', width: '200px' },
        { key: 'departamentoDetencion', label: 'Dpto. Det.', width: '120px' },
        { key: 'provinciaDetencion', label: 'Prov. Det.', width: '120px' },
        { key: 'distritoDetencion', label: 'Dist. Det.', width: '120px' },
        { key: 'tipoDelito', label: 'Delito', width: '240px' },
        { key: 'fechaDetencion', label: 'F. Detención', width: '110px' },
        { key: 'edad', label: 'Edad', width: '60px' },
        { key: 'motivoDetencion', label: 'Motivo Det.', width: '140px' },
        { key: 'unidadPolicial', label: 'Unidad Policial', width: '220px' },
        { key: 'tentativa', label: 'Tentativa', width: '80px' },
        { key: 'numeroParte', label: 'N° Parte', width: '120px' },
        { key: 'numeroAtestado', label: 'N° Atestado', width: '120px' },
        { key: 'fechaAtestado', label: 'F. Atestado', width: '110px' },
        { key: 'numeroOficio', label: 'N° Oficio', width: '120px' },
        { key: 'fechaOficio', label: 'F. Oficio', width: '110px' },
        { key: 'situacionJuridica', label: 'Sit. Jurídica', width: '120px' },
        { key: 'fechaLibertad', label: 'F. Libertad', width: '110px' },
        { key: 'distritoFiscal', label: 'Distrito Fiscal', width: '140px' },
        { key: 'dependenciaFiscalia', label: 'Dep. Fiscalía', width: '180px' },
        { key: 'numeroDenuncia', label: 'N° Denuncia', width: '120px' },
        { key: 'fechaRecepcion', label: 'F. Recepción', width: '110px' },
        { key: 'accionTomada', label: 'Acción Tomada', width: '140px' },
        { key: 'fechaAccionTomada', label: 'F. Acción', width: '110px' },
        { key: 'situacionDetenido', label: 'Sit. Detenido', width: '140px' },
        { key: 'fechaSituacionDetenido', label: 'F. Sit. Det.', width: '110px' },
        { key: 'prisionPreventiva', label: 'Prisión Prev.', width: '100px' },
        { key: 'nombreFiscalResponsable', label: 'Fiscal Resp.', width: '200px' },
        { key: 'delitoFiscalia', label: 'Delito Fiscal', width: '200px' },
        { key: 'juzgado1', label: 'Juzgado', width: '180px' },
        { key: 'numeroExpediente1', label: 'N° Expediente', width: '120px' },
        { key: 'accionTomada2', label: 'Acción', width: '120px' },
        { key: 'situacionJuridica2', label: 'Sit. Jurídica', width: '120px' },
        { key: 'fecha1', label: 'Fecha', width: '110px' },
        { key: 'situacionProcesal', label: 'Sit. Procesal', width: '140px' },
        { key: 'juzgado2', label: 'Juzgado', width: '180px' },
        { key: 'numeroExpediente2', label: 'N° Expediente', width: '120px' },
        { key: 'penal', label: 'Penal', width: '100px' },
        { key: 'fechaIngreso', label: 'F. Ingreso', width: '110px' },
        { key: 'fechaEgreso1', label: 'F. Egreso', width: '110px' },
        { key: 'libertad', label: 'Libertad', width: '80px' },
        { key: 'sentencia', label: 'Sentencia', width: '100px' },
        { key: 'tipoLibertad', label: 'Tipo Libertad', width: '140px' },
        { key: 'penaBeneficio', label: 'Pena/Benef.', width: '120px' },
        { key: 'desde', label: 'Desde', width: '110px' },
        { key: 'hasta', label: 'Hasta', width: '110px' },
        { key: 'autoridadJudicial', label: 'Autoridad Jud.', width: '160px' },
        { key: 'penitenciario', label: 'Penitenciario', width: '160px' },
        { key: 'fechaEgreso2', label: 'F. Egreso', width: '110px' },
        { key: 'traslado1', label: 'Traslado', width: '100px' },
        { key: 'fechaTraslado', label: 'F. Traslado', width: '110px' },
        { key: 'traslado2', label: 'Traslado', width: '100px' },
        { key: 'fuga', label: 'Fuga', width: '80px' },
        { key: 'fechaFuga', label: 'F. Fuga', width: '110px' },
        { key: 'fallece', label: 'Fallece', width: '80px' },
        { key: 'fechaFallecimiento', label: 'F. Fallece', width: '110px' },
        { key: 'extradicion', label: 'Extradición', width: '100px' },
        { key: 'paisExtradicion', label: 'País Extrad.', width: '120px' },
        { key: 'observaciones2', label: 'Observ.', width: '200px' },
        { key: 'campo81', label: 'Campo 81', width: '100px' },
        { key: 'campo82', label: 'Campo 82', width: '100px' },
    ];`;

if (pattern.test(content)) {
    content = content.replace(pattern, replacement);
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('✓ Archivo reparado exitosamente');
} else {
    console.log('✗ Patrón no encontrado');
    console.log('Buscando la línea 214 específicamente...');
    // Intentar con las líneas exactas
    const lines = content.split('\r\n');
    if (lines[213] && lines[213].includes('const columns = [\\\\n')) {
        console.log('Found broken line at index 213 (line 214)');
        // Encontrar dónde termina el array
        let endIndex = 213;
        while (endIndex < lines.length && !lines[endIndex].includes('];')) {
            endIndex++;
        }
        // Reemplazar desde línea 213 hasta endIndex con el array correcto
        const newLines = replacement.split('\n').map(l => l.replace(/\n$/, ''));
        lines.splice(213, endIndex - 213 + 1, ...newLines);
        content = lines.join('\r\n');
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log('✓ Archivo reparado exitosamente (método alternativo)');
    } else {
        console.log('✗ No se pudo encontrar la línea dañada');
    }
}
