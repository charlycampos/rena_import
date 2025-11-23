'use client';

import { useState, useEffect } from 'react';
import { Cloud, Upload, FileSpreadsheet, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { uploadFile } from '@/actions/upload';
import { validateGenderFromData } from '@/actions/validateGenderFromData';
import ValidationTable from './validation-table';
import OfficeSelectionModal from './office-selection-modal';
import { getCatalogsForValidation } from '@/actions/get-catalogs';
import type { ValidationResult } from '@/lib/validation/schema';

export default function ExcelImport() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [results, setResults] = useState<ValidationResult[] | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [showOfficeModal, setShowOfficeModal] = useState(false);
    const [offices, setOffices] = useState<string[]>([]);
    const [genderIssues, setGenderIssues] = useState<Set<number>>(new Set());

    // Cargar oficinas al iniciar
    // Cargar oficinas al iniciar
    useEffect(() => {
        getCatalogsForValidation().then(data => {
            if (data?.oficinas) {
                setOffices(data.oficinas);
            }
        });
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!file) {
            alert('Por favor selecciona un archivo');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const result = await uploadFile(formData);
            if (result.success && result.data) {
                setResults(result.data);
                setShowOfficeModal(true);

                // Ejecutar validación de género con los datos parseados
                console.log('🔍 Ejecutando validación de género...');
                const rawData = result.data.map(r => r.data);
                validateGenderFromData(rawData)
                    .then(validationResult => {
                        if (validationResult.success && validationResult.inconsistencies) {
                            const issueIndexes = new Set<number>(
                                validationResult.inconsistencies.map((issue: any) => issue.rowIndex as number)
                            );
                            setGenderIssues(issueIndexes);
                            console.log(`✅ Validación de género completada: ${issueIndexes.size} inconsistencias`);
                        } else {
                            console.error('❌ Error en validación de género:', validationResult.error);
                        }
                    })
                    .catch(err => console.error('Error ejecutando validación:', err));
            } else {
                alert('Error al procesar el archivo: ' + (result.error || 'Error desconocido'));
                setUploading(false);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error al procesar el archivo');
            setUploading(false);
        }
    };

    const handleReset = () => {
        setFile(null);
        setResults(null);
        setUploading(false);
        setShowOfficeModal(false);
    };

    const handleOfficeSelect = (office: string) => {
        if (!results) return;

        // Limpiar el nombre de la oficina (quitar "OFICINA " si existe)
        const cleanOfficeName = office.replace(/^OFICINA\s+/i, '').trim();

        // Actualizar todos los registros con la oficina seleccionada
        const updatedResults = results.map(row => ({
            ...row,
            data: {
                ...row.data,
                oficinaRena: cleanOfficeName,
                copiar: cleanOfficeName
            }
        }));

        setResults(updatedResults);
        setShowOfficeModal(false);
    };

    // Si ya tenemos resultados, mostrar solo la grilla (o el modal si está activo)
    if (results) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
                {showOfficeModal && (
                    <OfficeSelectionModal
                        offices={offices}
                        onSelect={handleOfficeSelect}
                    />
                )}
                {!showOfficeModal && (
                    <ValidationTable
                        results={results}
                        onReset={handleReset}
                        fileName={file?.name || 'Importación'}
                        genderIssues={genderIssues}
                    />
                )}
            </div>
        );
    }

    // Pantalla de carga inicial
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 shadow-2xl">
                        <FileSpreadsheet className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
                        Sistema RENADESPPLE
                    </h1>
                    <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
                        Importación inteligente de datos de personas detenidas con validación en tiempo real
                    </p>
                </div>

                {/* Upload Area */}
                <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                    <form onSubmit={handleSubmit}>
                        <div
                            className={`relative group transition-all duration-300 ${dragActive ? 'scale-105' : ''
                                }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <div
                                className={`relative bg-white/10 backdrop-blur-xl border-2 border-dashed rounded-3xl p-12 transition-all duration-300 ${dragActive
                                    ? 'border-indigo-400 bg-indigo-500/20 scale-105'
                                    : 'border-white/30 hover:border-indigo-400/50 hover:bg-white/15'
                                    }`}
                            >
                                {!file && (
                                    <input
                                        type="file"
                                        accept=".xlsx,.xls"
                                        onChange={handleFileChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        disabled={uploading}
                                    />
                                )}

                                <div className="text-center relative z-0">
                                    {!file ? (
                                        <>
                                            <div className="mb-6 relative">
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
                                                </div>
                                                <Cloud className="w-24 h-24 text-indigo-300 mx-auto relative animate-bounce" style={{ animationDuration: '3s' }} />
                                            </div>
                                            <h3 className="text-2xl font-bold text-white mb-3">
                                                Arrastra tu archivo Excel aquí
                                            </h3>
                                            <p className="text-indigo-200 mb-6">
                                                o haz click para seleccionar
                                            </p>
                                            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                                                <Upload className="w-5 h-5 mr-2" />
                                                Seleccionar Archivo
                                            </div>
                                        </>
                                    ) : (
                                        <div className="animate-in fade-in zoom-in duration-300">
                                            <div className="mb-6">
                                                <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-white mb-2">
                                                Archivo Listo
                                            </h3>
                                            <p className="text-indigo-200 mb-6 flex items-center justify-center">
                                                <FileSpreadsheet className="w-5 h-5 mr-2" />
                                                {file.name}
                                            </p>
                                            <div className="flex items-center justify-center space-x-4">
                                                <button
                                                    type="button"
                                                    onClick={() => setFile(null)}
                                                    disabled={uploading}
                                                    className="px-6 py-3 bg-white/10 text-white rounded-xl font-medium hover:bg-white/20 transition-all disabled:opacity-50"
                                                >
                                                    Cambiar Archivo
                                                </button>
                                                <button
                                                    type="submit"
                                                    disabled={uploading}
                                                    className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-green-500/50 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                                >
                                                    {uploading ? (
                                                        <>
                                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                                                            Procesando...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Sparkles className="w-5 h-5 mr-2" />
                                                            Iniciar Validación
                                                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* Features */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                        {[
                            { icon: CheckCircle2, title: 'Validación Instantánea', desc: 'Verifica datos contra 17 catálogos' },
                            { icon: Sparkles, title: 'Corrección Inteligente', desc: 'Sugerencias automáticas de valores' },
                            { icon: FileSpreadsheet, title: 'Exportación TXT', desc: 'Compatible con RENADESPPLE' }
                        ].map((feature, idx) => (
                            <div
                                key={idx}
                                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-8"
                                style={{ animationDelay: `${300 + idx * 100}ms` }}
                            >
                                <feature.icon className="w-8 h-8 text-indigo-400 mb-4" />
                                <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                                <p className="text-indigo-200 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
