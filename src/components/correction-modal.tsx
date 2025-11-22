'use client';

import { useState, useMemo } from 'react';
import { X, Search, ChevronRight, MapPin } from 'lucide-react';

interface UbigeoOption {
    departamento: string;
    provincia: string;
    distrito: string;
    label: string;
}

interface CorrectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    fieldName: string;
    currentValue: string;
    options: string[];
    onSelect: (value: string, ubigeoData?: { departamento: string, provincia: string, distrito: string }) => void;
    // Props adicionales para UBIGEO
    isUbigeo?: boolean;
    ubigeoOptions?: UbigeoOption[];
    ubigeoField?: 'departamentoDetencion' | 'provinciaDetencion' | 'distritoDetencion' |
    'departamentoNacimiento' | 'provinciaNacimiento' | 'distritoNacimiento';
    currentDepartamento?: string;
    currentProvincia?: string;
    currentDistrito?: string;
}

export default function CorrectionModal({
    isOpen,
    onClose,
    fieldName,
    currentValue,
    options,
    onSelect,
    isUbigeo = false,
    ubigeoOptions = [],
    ubigeoField,
    currentDepartamento = '',
    currentProvincia = '',
    currentDistrito = ''
}: CorrectionModalProps) {
    const [searchTerm, setSearchTerm] = useState('');

    // DEBUG: Log para verificar props
    if (isOpen && isUbigeo) {
        console.log('Modal UBIGEO abierto:', {
            isUbigeo,
            ubigeoField,
            ubigeoOptionsCount: ubigeoOptions?.length || 0,
            optionsCount: options.length,
            currentValue
        });
    }

    // Determinar si usar búsqueda jerárquica o simple
    // Usar ubigeoFull (jerárquico) para TODOS los campos de UBIGEO
    const useHierarchical = isUbigeo;

    // Función para normalizar texto (sin tildes, mayúsculas)
    const normalizeText = (text: string) => {
        return text
            .trim()
            .toUpperCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    };

    // Función para resaltar coincidencias en el texto
    const highlightMatch = (text: string, search: string) => {
        if (!search) return text;

        const normalizedText = normalizeText(text);
        const normalizedSearch = normalizeText(search);
        const index = normalizedText.indexOf(normalizedSearch);

        if (index === -1) return text;

        const start = text.substring(0, index);
        const match = text.substring(index, index + search.length);
        const end = text.substring(index + search.length);

        return (
            <>
                {start}
                <span className="bg-yellow-200 text-gray-900 font-semibold">{match}</span>
                {end}
            </>
        );
    };

    // Filtrado y ordenamiento para UBIGEO
    const filteredUbigeoOptions = useMemo(() => {
        if (!isUbigeo || !ubigeoOptions) return [];

        const term = normalizeText(searchTerm);

        if (!term) return ubigeoOptions;

        // Filtrar y calcular score de relevancia
        const scored = ubigeoOptions
            .map(option => {
                const normDepto = normalizeText(option.departamento);
                const normProv = normalizeText(option.provincia);
                const normDist = normalizeText(option.distrito);

                let score = 0;
                let matchField = '';

                // Coincidencia exacta (máxima prioridad)
                if (normDist === term) {
                    score = 1000;
                    matchField = 'distrito';
                } else if (normProv === term) {
                    score = 900;
                    matchField = 'provincia';
                } else if (normDepto === term) {
                    score = 800;
                    matchField = 'departamento';
                }
                // Coincidencia por inicio de palabra
                else if (normDist.startsWith(term)) {
                    score = 700;
                    matchField = 'distrito';
                } else if (normProv.startsWith(term)) {
                    score = 600;
                    matchField = 'provincia';
                } else if (normDepto.startsWith(term)) {
                    score = 500;
                    matchField = 'departamento';
                }
                // Coincidencia por contiene
                else if (normDist.includes(term)) {
                    score = 400;
                    matchField = 'distrito';
                } else if (normProv.includes(term)) {
                    score = 300;
                    matchField = 'provincia';
                } else if (normDepto.includes(term)) {
                    score = 200;
                    matchField = 'departamento';
                }

                return { option, score, matchField };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score);

        return scored.map(item => item.option);
    }, [isUbigeo, ubigeoOptions, searchTerm]);

    // Filtrado normal para opciones simples
    const filteredOptions = useMemo(() => {
        if (useHierarchical) return [];

        if (!searchTerm) return options;
        const term = normalizeText(searchTerm);
        return options.filter(option => normalizeText(option).includes(term));
    }, [useHierarchical, options, searchTerm]);

    if (!isOpen) return null;

    const handleSelect = (value: string) => {
        onSelect(value);
        setSearchTerm('');
        onClose();
    };

    const handleUbigeoSelect = (ubigeo: UbigeoOption) => {
        // Retornar los 3 valores del UBIGEO completo
        onSelect('', {
            departamento: ubigeo.departamento,
            provincia: ubigeo.provincia,
            distrito: ubigeo.distrito
        });
        setSearchTerm('');
        onClose();
    };

    const totalOptions = useHierarchical ? filteredUbigeoOptions.length : filteredOptions.length;

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            {isUbigeo && <MapPin className="w-5 h-5 text-indigo-600" />}
                            Corregir {isUbigeo ? 'UBIGEO Completo' : fieldName}
                        </h3>
                        {isUbigeo ? (
                            <div className="mt-3 space-y-1.5">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Valores actuales:</p>
                                <div className="bg-gray-50 rounded-lg p-3 space-y-2 border border-gray-200">
                                    <div className="flex items-start gap-2">
                                        <span className="text-xs font-medium text-gray-500 w-24 flex-shrink-0">Departamento:</span>
                                        <span className="text-sm font-medium text-gray-900">{currentDepartamento || <span className="text-red-500 italic">Sin valor</span>}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-xs font-medium text-gray-500 w-24 flex-shrink-0">Provincia:</span>
                                        <span className="text-sm font-medium text-gray-900">{currentProvincia || <span className="text-red-500 italic">Sin valor</span>}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-xs font-medium text-gray-500 w-24 flex-shrink-0">Distrito:</span>
                                        <span className="text-sm font-medium text-gray-900">{currentDistrito || <span className="text-red-500 italic">Sin valor</span>}</span>
                                    </div>
                                </div>
                                <p className="text-xs text-indigo-600 mt-2">
                                    💡 Selecciona un UBIGEO completo para actualizar los 3 campos simultáneamente
                                </p>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 mt-1">
                                Valor actual: <span className="font-medium text-gray-700">{currentValue || '(vacío)'}</span>
                            </p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors ml-4 flex-shrink-0"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder={isUbigeo ? "Buscar ubicación... (ej. Miraflores, Lima, Arequipa)" : "Buscar opción..."}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none text-sm"
                            autoFocus
                        />
                    </div>
                    <div className="text-xs text-gray-500 mt-2">
                        {totalOptions} resultado{totalOptions !== 1 ? 's' : ''} encontrado{totalOptions !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2">
                    {totalOptions === 0 ? (
                        <div className="text-center py-10 text-gray-400">
                            <p>No se encontraron coincidencias</p>
                            <p className="text-xs mt-1">Intenta con otro término de búsqueda</p>
                        </div>
                    ) : useHierarchical ? (
                        <div className="space-y-1">
                            {filteredUbigeoOptions.map((ubigeo, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleUbigeoSelect(ubigeo)}
                                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-indigo-50 transition-colors flex items-start justify-between group border border-transparent hover:border-indigo-200"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                                            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                            <span>{highlightMatch(ubigeo.distrito, searchTerm)}</span>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1 ml-6 flex items-center gap-1">
                                            <span>{highlightMatch(ubigeo.provincia, searchTerm)}</span>
                                            <span>·</span>
                                            <span>{highlightMatch(ubigeo.departamento, searchTerm)}</span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 flex-shrink-0 mt-1" />
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredOptions.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleSelect(option)}
                                    className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between group text-sm"
                                >
                                    <span className="text-gray-700">{highlightMatch(option, searchTerm)}</span>
                                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-gray-200 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
}
