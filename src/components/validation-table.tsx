'use client';

import { useState, useEffect, useRef } from 'react';
import {
    Upload, FileText, AlertCircle, Check, X,
    ChevronDown, ChevronRight, Search, Filter,
    Download, RefreshCw, Edit2, Save, LayoutGrid, ArrowLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { validateData, ValidationResult, Catalogs } from '@/lib/validation/validator';
import { getCatalogsForValidation } from '@/actions/get-catalogs';
import CorrectionModal from './correction-modal';
import { generateTxtContent } from '@/lib/txt/generator';

interface ValidationTableProps {
    results: ValidationResult[];
    fileName: string;
    onReset: () => void;
    genderIssues?: Set<number>;
}

export default function ValidationTable({ results: initialResults, fileName, onReset, genderIssues }: ValidationTableProps) {
    const [results, setResults] = useState<ValidationResult[]>(initialResults || []);
    const [catalogs, setCatalogs] = useState<Catalogs | null>(null);
    const [filter, setFilter] = useState<'all' | 'valid' | 'invalid'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [hoveredRow, setHoveredRow] = useState<number | null>(null);
    const [localGenderIssues, setLocalGenderIssues] = useState<Set<number>>(genderIssues || new Set());

    const [modalState, setModalState] = useState<{
        isOpen: boolean;
        rowIndex: number;
        field: string;
        fieldName: string;
        currentValue: string;
        options: string[];
        isUbigeo?: boolean;
        ubigeoField?: 'departamentoDetencion' | 'provinciaDetencion' | 'distritoDetencion' |
        'departamentoNacimiento' | 'provinciaNacimiento' | 'distritoNacimiento';
        // Valores actuales de los 3 campos de UBIGEO
        currentDepartamento?: string;
        currentProvincia?: string;
        currentDistrito?: string;
    } | null>(null);

    const [editingCell, setEditingCell] = useState<{
        rowIndex: number;
        field: string;
        value: string;
    } | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingCell && inputRef.current) {
            inputRef.current.focus();
        }
    }, [editingCell]);

    useEffect(() => {
        getCatalogsForValidation().then(cats => {
            if (cats) {
                setCatalogs(cats);
            }
        });
    }, []);

    const stats = {
        total: results?.length || 0,
        valid: results?.filter(r => r.valid).length || 0,
        invalid: results?.filter(r => !r.valid).length || 0
    };

    const filteredResults = (results || []).filter(result => {
        if (filter === 'valid' && !result.valid) return false;
        if (filter === 'invalid' && result.valid) return false;

        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            return Object.values(result.data).some(val =>
                String(val).toLowerCase().includes(searchLower)
            );
        }
        return true;
    });

    const handleDownload = () => {
        const content = generateTxtContent((results || []).map(r => r.data), catalogs);
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `RENADESPPLE_${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const catalogFields = [
        'tipoDocumentoIdentidad', 'pais', 'unidadPolicial',
        'departamentoDetencion', 'provinciaDetencion', 'distritoDetencion',
        'departamentoNacimiento', 'provinciaNacimiento', 'distritoNacimiento',
        'estadoCivil', 'sexo', 'modalidad', 'motivoDetencion',
        'nombreSubUnidad', 'gradoProfesional'
    ];

    const handleCellClick = (result: ValidationResult, field: keyof ValidationResult['data'], fieldName: string) => {
        const isCatalog = catalogFields.includes(field);
        const currentValue = String(result.data[field] || '');

        if (isCatalog) {
            let options: string[] = [];
            let isUbigeo = false;
            let ubigeoField: 'departamentoDetencion' | 'provinciaDetencion' | 'distritoDetencion' |
                'departamentoNacimiento' | 'provinciaNacimiento' | 'distritoNacimiento' | undefined;

            // Detectar si es un campo de UBIGEO (detención o nacimiento)
            if (field === 'departamentoDetencion' || field === 'provinciaDetencion' || field === 'distritoDetencion' ||
                field === 'departamentoNacimiento' || field === 'provinciaNacimiento' || field === 'distritoNacimiento') {
                isUbigeo = true;
                ubigeoField = field as typeof ubigeoField;
            }

            if (catalogs) {
                const catalogMap: { [key: string]: string[] } = {
                    tipoDocumentoIdentidad: catalogs.tiposDocumento,
                    pais: catalogs.paises,
                    unidadPolicial: catalogs.unidadesPoliciales,
                    // Para UBIGEO: usar solo la lista simple del campo específico
                    departamentoDetencion: catalogs.departamentos,
                    provinciaDetencion: catalogs.provincias,
                    distritoDetencion: catalogs.distritos,
                    departamentoNacimiento: catalogs.departamentos,
                    provinciaNacimiento: catalogs.provincias,
                    distritoNacimiento: catalogs.distritos,
                    estadoCivil: catalogs.estadosCiviles,
                    sexo: catalogs.sexos,
                    gradoProfesional: catalogs.gradosInstruccion || [],
                    // tipoDelito y subTipoDelito NO tienen validación de catálogo
                    modalidad: catalogs.modalidades,
                    motivoDetencion: catalogs.motivosDetencion,
                    nombreSubUnidad: catalogs.subUnidadesPnp,
                };
                options = catalogMap[field] || [];
            }

            // Determinar si es detención o nacimiento para pasar los valores correctos
            const isDetencion = field.includes('Detencion');
            const isNacimiento = field.includes('Nacimiento');

            setModalState({
                isOpen: true,
                rowIndex: result.rowIndex,
                field,
                fieldName,
                currentValue,
                options,
                isUbigeo,
                ubigeoField,
                // Si es UBIGEO, pasar los 3 valores actuales según el tipo
                currentDepartamento: isUbigeo ? String(
                    isDetencion ? result.data.departamentoDetencion :
                        isNacimiento ? result.data.departamentoNacimiento : ''
                ) : undefined,
                currentProvincia: isUbigeo ? String(
                    isDetencion ? result.data.provinciaDetencion :
                        isNacimiento ? result.data.provinciaNacimiento : ''
                ) : undefined,
                currentDistrito: isUbigeo ? String(
                    isDetencion ? result.data.distritoDetencion :
                        isNacimiento ? result.data.distritoNacimiento : ''
                ) : undefined,
            });
        } else {
            setEditingCell({
                rowIndex: result.rowIndex,
                field,
                value: currentValue
            });
        }
    };

    const handleUpdateValue = (rowIndex: number, field: string, newValue: string) => {
        console.log('💾 handleUpdateValue called:', { rowIndex, field, newValue });

        // Si se está corrigiendo el campo sexo, remover de gender issues
        if (field === 'sexo') {
            setLocalGenderIssues(prev => {
                const newSet = new Set(prev);
                newSet.delete(rowIndex);
                return newSet;
            });
        }

        // Crear un nuevo array con objetos completamente nuevos
        const updatedResults = results.map((result, index) => {
            if (index !== rowIndex) {
                return result;
            }

            // Crear una copia completamente nueva del objeto data
            const newData = { ...result.data };
            newData[field as keyof ValidationResult['data']] = newValue as any;

            console.log('📝 Actualizando campo:', field, 'con valor:', newValue);

            // Revalidar con los nuevos datos
            const revalidated = validateData([newData], catalogs || undefined);

            // Retornar un objeto completamente nuevo
            return {
                ...revalidated[0],
                rowIndex: index,
                data: newData
            };
        });

        console.log('✅ Estado actualizado');
        setResults(updatedResults);
    };

    const handleModalCorrection = (
        value: string,
        ubigeoData?: { departamento: string, provincia: string, distrito: string }
    ) => {
        if (modalState) {
            console.log('🔍 handleModalCorrection called:', { value, ubigeoData, modalState });

            if (ubigeoData) {
                // Si es UBIGEO, actualizar los 3 campos simultáneamente
                // IMPORTANTE: Crear nuevos objetos para que React detecte el cambio
                const updatedResults = results.map((result, index) => {
                    if (index !== modalState.rowIndex) {
                        return result;
                    }

                    // Crear una copia completamente nueva del objeto data
                    const newData = { ...result.data };

                    console.log('📝 Datos ANTES de actualizar:', {
                        departamentoNacimiento: newData.departamentoNacimiento,
                        provinciaNacimiento: newData.provinciaNacimiento,
                        distritoNacimiento: newData.distritoNacimiento
                    });

                    // Determinar si es detención o nacimiento
                    const isDetencion = modalState.ubigeoField?.includes('Detencion');
                    const isNacimiento = modalState.ubigeoField?.includes('Nacimiento');

                    console.log('🎯 Tipo de ubigeo:', { isDetencion, isNacimiento, ubigeoField: modalState.ubigeoField });

                    if (isDetencion) {
                        newData.departamentoDetencion = ubigeoData.departamento;
                        newData.provinciaDetencion = ubigeoData.provincia;
                        newData.distritoDetencion = ubigeoData.distrito;
                    } else if (isNacimiento) {
                        newData.departamentoNacimiento = ubigeoData.departamento;
                        newData.provinciaNacimiento = ubigeoData.provincia;
                        newData.distritoNacimiento = ubigeoData.distrito;

                        console.log('✅ Datos DESPUÉS de actualizar:', {
                            departamentoNacimiento: newData.departamentoNacimiento,
                            provinciaNacimiento: newData.provinciaNacimiento,
                            distritoNacimiento: newData.distritoNacimiento
                        });
                    }

                    // Revalidar con los nuevos datos
                    const revalidated = validateData([newData], catalogs || undefined);

                    // Retornar un objeto completamente nuevo
                    return {
                        ...revalidated[0],
                        rowIndex: index,
                        data: newData
                    };
                });

                console.log('💾 Actualizando results completo');
                setResults(updatedResults);
            } else {
                // Actualización simple de un campo (incluye modalidad)
                handleUpdateValue(modalState.rowIndex, modalState.field, value);
            }
            setModalState(null);
        }
    };

    const handleInlineSave = () => {
        if (editingCell) {
            handleUpdateValue(editingCell.rowIndex, editingCell.field, editingCell.value);
            setEditingCell(null);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleInlineSave();
        if (e.key === 'Escape') setEditingCell(null);
    };

    // Función para formatear fechas a DD/MM/AAAA
    const formatDate = (dateStr: string | undefined): string => {
        if (!dateStr) return '';

        // Si ya está en formato DD/MM/AAAA, devolverlo tal cual
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
            return dateStr;
        }

        // Intentar parsear diferentes formatos
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr; // Si no es válida, devolver original

            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();

            return `${day}/${month}/${year}`;
        } catch {
            return dateStr; // Si hay error, devolver original
        }
    };

    const getFieldError = (result: ValidationResult, field: keyof ValidationResult['data']) => {
        return result.errors.find(e => e.field === field);
    };

    const columns = [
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
    ];

    return (
        <>
            <div className="min-h-screen bg-[#f8f9fa]">
                <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
                    <div className="px-6 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button onClick={onReset} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium">
                                <ArrowLeft className="w-4 h-4" />
                                Volver
                            </button>
                            <div className="h-4 w-px bg-gray-300"></div>
                            <div className="flex items-center gap-2">
                                <div className="bg-indigo-50 p-1.5 rounded-md">
                                    <FileText className="w-4 h-4 text-indigo-600" />
                                </div>
                                <span className="text-sm font-semibold text-gray-900">{fileName || 'Importación'}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            {stats.invalid === 0 && results.length > 0 && (
                                <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-sm transition-all text-sm font-medium">
                                    <Download className="w-4 h-4" />
                                    Exportar TXT
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-4 overflow-x-auto">
                        <div className="flex items-center gap-2">
                            {[
                                { id: 'all', label: 'Todos', count: stats.total, icon: LayoutGrid },
                                { id: 'valid', label: 'Válidos', count: stats.valid, icon: Check },
                                { id: 'invalid', label: 'Errores', count: stats.invalid, icon: AlertCircle },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setFilter(item.id as any)}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                                        filter === item.id ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200" : "text-gray-600 hover:bg-gray-200/50"
                                    )}
                                >
                                    <item.icon className={cn("w-3.5 h-3.5", item.id === 'valid' ? "text-emerald-600" : item.id === 'invalid' ? "text-red-600" : "text-gray-500")} />
                                    {item.label}
                                    <span className="bg-gray-100 px-1.5 rounded-full text-xs text-gray-600">{item.count}</span>
                                </button>
                            ))}
                        </div>
                        <div className="relative flex-shrink-0">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Buscar en registros..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-64"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[calc(100vh-180px)]">
                        <div className="overflow-auto flex-1 relative">
                            <table className="w-full border-collapse text-left">
                                <thead className="bg-gray-50 sticky top-0 z-20 shadow-sm">
                                    <tr>
                                        <th className="sticky left-0 z-30 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-r border-gray-200 w-[60px]">#</th>
                                        <th className="sticky left-[60px] z-30 bg-gray-50 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-r border-gray-200 w-[100px]">Estado</th>
                                        {columns.map((col) => (
                                            <th key={col.key} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-100 whitespace-nowrap" style={{ minWidth: col.width }}>
                                                {col.label}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredResults.map((result) => (
                                        <tr
                                            key={result.rowIndex}
                                            onMouseEnter={() => setHoveredRow(result.rowIndex)}
                                            onMouseLeave={() => setHoveredRow(null)}
                                            className="group hover:bg-gray-50/80 transition-colors"
                                        >
                                            <td className="sticky left-0 z-10 bg-white group-hover:bg-gray-50/80 px-4 py-3 text-xs font-medium text-gray-400 border-r border-gray-100">
                                                {result.rowIndex + 1}
                                            </td>
                                            <td className="sticky left-[60px] z-10 bg-white group-hover:bg-gray-50/80 px-4 py-3 border-r border-gray-100">
                                                {result.valid ? (
                                                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                        <Check className="w-3 h-3" />
                                                        <span className="text-[10px] font-bold uppercase">OK</span>
                                                    </div>
                                                ) : (
                                                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-50 text-red-700 border border-red-100">
                                                        <X className="w-3 h-3" />
                                                        <span className="text-[10px] font-bold uppercase">{result.errors.length} Err</span>
                                                    </div>
                                                )}
                                            </td>

                                            {columns.map((col) => {
                                                const value = result.data[col.key as keyof ValidationResult['data']] || '';
                                                const error = getFieldError(result, col.key as keyof ValidationResult['data']);
                                                const hasError = !!error;

                                                // Detectar si es campo sexo con inconsistencia de género
                                                const hasGenderIssue = col.key === 'sexo' && localGenderIssues?.has(result.rowIndex);

                                                const isEditing = editingCell?.rowIndex === result.rowIndex && editingCell?.field === col.key;

                                                return (
                                                    <td
                                                        key={col.key}
                                                        onClick={() => {
                                                            // Permitir click en campos de ubigeo de nacimiento siempre (con o sin error)
                                                            const isUbigeoNacimiento = col.key === 'departamentoNacimiento' ||
                                                                col.key === 'provinciaNacimiento' ||
                                                                col.key === 'distritoNacimiento';

                                                            // Permitir edición inline en campos de datos de padres
                                                            const isParentField = col.key === 'apellidoPaternoPadre' ||
                                                                col.key === 'apellidoMaternoPadre' ||
                                                                col.key === 'nombresPadre' ||
                                                                col.key === 'apellidoPaternoMadre' ||
                                                                col.key === 'apellidoMaternoMadre' ||
                                                                col.key === 'nombresMadre';

                                                            // Verificar si es un campo de catálogo
                                                            const isCatalogField = catalogFields.includes(col.key);

                                                            if (isUbigeoNacimiento && !isEditing) {
                                                                handleCellClick(result, col.key as keyof ValidationResult['data'], col.label);
                                                            } else if (isParentField && !isEditing) {
                                                                // Activar edición inline para campos de padres
                                                                setEditingCell({
                                                                    rowIndex: result.rowIndex,
                                                                    field: col.key,
                                                                    value: String(result.data[col.key as keyof ValidationResult['data']] || '')
                                                                });
                                                            } else if (hasGenderIssue && !isEditing) {
                                                                // Permitir edición en sexo con problema de género
                                                                handleCellClick(result, col.key as keyof ValidationResult['data'], col.label);
                                                            } else if (isCatalogField && !isEditing) {
                                                                // Permitir click en cualquier campo de catálogo
                                                                handleCellClick(result, col.key as keyof ValidationResult['data'], col.label);
                                                            } else if (hasError && !isEditing) {
                                                                handleCellClick(result, col.key as keyof ValidationResult['data'], col.label);
                                                            }
                                                        }}
                                                        className={cn(
                                                            "px-4 py-2.5 text-sm border-r border-gray-50 last:border-0 whitespace-nowrap relative transition-all",
                                                            hasError
                                                                ? "bg-red-50/60 text-red-900 font-medium cursor-pointer hover:bg-red-100 ring-inset hover:ring-1 hover:ring-red-300"
                                                                : hasGenderIssue
                                                                    ? "bg-red-100 text-red-900 font-bold cursor-pointer hover:bg-red-200 ring-2 ring-red-400"
                                                                    : (col.key === 'departamentoNacimiento' || col.key === 'provinciaNacimiento' || col.key === 'distritoNacimiento')
                                                                        ? "text-gray-700 cursor-pointer hover:bg-blue-50 transition-colors"
                                                                        : (col.key === 'apellidoPaternoPadre' || col.key === 'apellidoMaternoPadre' || col.key === 'nombresPadre' ||
                                                                            col.key === 'apellidoPaternoMadre' || col.key === 'apellidoMaternoMadre' || col.key === 'nombresMadre')
                                                                            ? "text-gray-700 cursor-text hover:bg-green-50 transition-colors"
                                                                            : "text-gray-700 cursor-default",
                                                            isEditing && "p-0 bg-white ring-2 ring-indigo-500 z-10"
                                                        )}
                                                    >
                                                        {isEditing ? (
                                                            <div className="flex items-center h-full w-full">
                                                                <input
                                                                    ref={inputRef}
                                                                    type="text"
                                                                    value={editingCell.value}
                                                                    onChange={(e) => setEditingCell({ ...editingCell, value: e.target.value })}
                                                                    onKeyDown={handleKeyDown}
                                                                    onBlur={handleInlineSave}
                                                                    className="w-full h-full px-4 py-2.5 border-none focus:ring-0 text-sm font-medium bg-transparent text-red-900"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className="truncate max-w-[200px]">
                                                                    {(() => {
                                                                        // Formatear fechas
                                                                        if (col.key === 'fechaNacimiento' || col.key === 'fechaDetencion' || col.key === 'fechaLibertad') {
                                                                            const formattedDate = formatDate(value);
                                                                            return formattedDate || <span className="text-gray-300 italic text-xs">Vacío</span>;
                                                                        }
                                                                        return value || <span className="text-gray-300 italic text-xs">Vacío</span>;
                                                                    })()}
                                                                </span>
                                                                {hasGenderIssue && (
                                                                    <div className="flex items-center gap-1">
                                                                        <AlertCircle className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                                                                        <span className="text-[10px] text-red-700 font-bold uppercase">Verificar</span>
                                                                    </div>
                                                                )}
                                                                {hasError && (
                                                                    <div className="flex items-center gap-1">
                                                                        <Edit2 className="w-3 h-3 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                                        <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="bg-gray-50 border-t border-gray-200 px-6 py-2 text-xs text-gray-500 flex justify-between items-center">
                            <span>Mostrando {filteredResults.length} registros</span>
                            <span>Sistema de Validación RENADESPPLE v1.0</span>
                        </div>
                    </div>
                </div>
            </div>

            {modalState && (
                <CorrectionModal
                    isOpen={modalState.isOpen}
                    onClose={() => setModalState(null)}
                    fieldName={modalState.fieldName}
                    currentValue={modalState.currentValue}
                    options={modalState.options}
                    onSelect={handleModalCorrection}
                    isUbigeo={modalState.isUbigeo}
                    ubigeoOptions={catalogs?.ubigeoFull || []}
                    ubigeoField={modalState.ubigeoField}
                    currentDepartamento={modalState.currentDepartamento}
                    currentProvincia={modalState.currentProvincia}
                    currentDistrito={modalState.currentDistrito}
                />
            )}
        </>
    );
}
