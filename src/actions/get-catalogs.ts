'use server';

import { db } from '@/db';
import { eq } from 'drizzle-orm';
import {
    catalogDelitos,
    catalogPais,
    catalogDepartamento,
    catalogProvincia,
    catalogDistrito,
    catalogTipoDocumento,
    catalogEstadoCivil,
    catalogSexo,
    catalogUnidadPolicial,
    catalogSubUnidadPnp,
    catalogModalidad,
    catalogMotivoDetencion,
    catalogOficinaRenadespple,
    catalogGradoInstruccion,
} from '@/db/schema';

export async function getCatalogsForValidation() {
    try {
        const [
            delitos, paises, departamentos, provincias, distritos,
            tiposDocumento, estadosCiviles, sexos, unidadesPoliciales,
            subUnidadesPnp, modalidades, motivosDetencion, oficinas, gradosInstruccion
        ] = await Promise.all([
            db.select().from(catalogDelitos).where(eq(catalogDelitos.activo, true)),
            db.select().from(catalogPais).where(eq(catalogPais.activo, true)),
            db.select().from(catalogDepartamento).where(eq(catalogDepartamento.activo, true)),
            db.select().from(catalogProvincia).where(eq(catalogProvincia.activo, true)),
            db.select().from(catalogDistrito).where(eq(catalogDistrito.activo, true)),
            db.select().from(catalogTipoDocumento).where(eq(catalogTipoDocumento.activo, true)),
            db.select().from(catalogEstadoCivil).where(eq(catalogEstadoCivil.activo, true)),
            db.select().from(catalogSexo).where(eq(catalogSexo.activo, true)),
            db.select().from(catalogUnidadPolicial).where(eq(catalogUnidadPolicial.activo, true)),
            db.select().from(catalogSubUnidadPnp).where(eq(catalogSubUnidadPnp.activo, true)),
            db.select().from(catalogModalidad).where(eq(catalogModalidad.activo, true)),
            db.select().from(catalogMotivoDetencion).where(eq(catalogMotivoDetencion.activo, true)),
            db.select().from(catalogOficinaRenadespple).where(eq(catalogOficinaRenadespple.activo, true)),
            db.select().from(catalogGradoInstruccion).where(eq(catalogGradoInstruccion.activo, true)),
        ]);

        console.log(`Catálogos cargados: ${estadosCiviles.length} estados civiles, ${motivosDetencion.length} motivos.`);


        // Construir estructura jerárquica de Ubigeo para el buscador
        // Mapear IDs a nombres para búsqueda rápida
        const deptMap = new Map(departamentos.map(d => [d.id, d.nombre]));
        const provMap = new Map(provincias.map(p => [p.id, { nombre: p.nombre, deptoId: p.departamentoId }]));

        const ubigeoFull = distritos.map(d => {
            const prov = provMap.get(d.provinciaId!) || { nombre: 'DESCONOCIDO', deptoId: 0 };
            const depto = deptMap.get(prov.deptoId!) || 'DESCONOCIDO';
            return {
                distrito: d.nombre,
                provincia: prov.nombre,
                departamento: depto,
                label: `${depto} > ${prov.nombre} > ${d.nombre}`
            };
        });

        return {
            // Listas simples (solo nombres) para validación
            delitos: delitos.map(d => d.nombre.trim()),
            paises: paises.map(p => p.nombre.trim()),
            departamentos: departamentos.map(d => d.nombre.trim()),
            provincias: provincias.map(p => p.nombre.trim()),
            distritos: distritos.map(d => d.nombre.trim()),
            tiposDocumento: tiposDocumento.map(t => t.nombre.trim()),
            estadosCiviles: estadosCiviles.map(e => e.nombre.trim()),
            sexos: sexos.map(s => s.nombre.trim()),
            unidadesPoliciales: unidadesPoliciales.map(u => u.nombre.trim()),
            subUnidadesPnp: subUnidadesPnp.map(s => s.nombre.trim()),
            modalidades: delitos.map(d => d.nombre.trim()),
            motivosDetencion: motivosDetencion.map(m => m.nombre.trim()),
            gradosInstruccion: gradosInstruccion.map(g => g.nombre.trim()),
            oficinas: oficinas.map(o => o.nombre.trim()),

            // Data extra para componentes inteligentes
            ubigeoFull: ubigeoFull.map(u => ({
                distrito: u.distrito.trim(),
                provincia: u.provincia.trim(),
                departamento: u.departamento.trim(),
                label: `${u.departamento.trim()} > ${u.provincia.trim()} > ${u.distrito.trim()}`
            })),

            // Mapas de nombre → código para exportación TXT
            // Solo para catálogos que tienen campo 'codigo'
            codigosPaises: new Map(paises.map(p => [p.nombre.trim(), p.codigo?.trim() || p.nombre.trim()])),
            codigosTiposDocumento: new Map(tiposDocumento.map(t => [t.nombre.trim(), t.abreviatura?.trim() || t.nombre.trim()])),
            codigosEstadosCiviles: new Map(estadosCiviles.map(e => [e.nombre.trim(), e.nombre.trim()])), // No tiene código
            codigosSexos: new Map(sexos.map(s => [s.nombre.trim(), s.codigo?.trim() || s.nombre.trim()])),
            codigosUnidadesPoliciales: new Map(unidadesPoliciales.map(u => [u.nombre.trim(), u.codigo?.trim() || u.nombre.trim()])),
            codigosMotivoDetencion: new Map(motivosDetencion.map(m => [m.nombre.trim(), m.nombre.trim()])), // No tiene código
            codigosDepartamentos: new Map(departamentos.map(d => [d.nombre.trim(), d.codigo?.trim() || d.nombre.trim()])),
            codigosProvincias: new Map(provincias.map(p => [p.nombre.trim(), p.codigo?.trim() || p.nombre.trim()])),
            codigosDistritos: new Map(distritos.map(d => [d.nombre.trim(), d.codigo?.trim() || d.nombre.trim()])),
        };
    } catch (error) {
        console.error('Error al obtener catálogos:', error);
        return null;
    }
}
