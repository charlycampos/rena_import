'use client';

import { useState } from 'react';
import { Building2, Check, Search } from 'lucide-react';

interface OfficeSelectionModalProps {
    offices: string[];
    onSelect: (office: string) => void;
}

export default function OfficeSelectionModal({ offices, onSelect }: OfficeSelectionModalProps) {
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<string | null>(null);

    const filteredOffices = offices.filter(office =>
        office.toLowerCase().includes(search.toLowerCase())
    );

    const handleConfirm = () => {
        if (selected) {
            onSelect(selected);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold">Selecciona tu Oficina</h2>
                    </div>
                    <p className="text-indigo-100">
                        Por favor indica a qué oficina RENADESPPLE perteneces para continuar.
                    </p>
                </div>

                <div className="p-6">
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Buscar oficina..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            autoFocus
                        />
                    </div>

                    <div className="h-64 overflow-y-auto border border-gray-100 rounded-xl mb-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                        {filteredOffices.length > 0 ? (
                            <div className="space-y-1 p-1">
                                {filteredOffices.map((office) => (
                                    <button
                                        key={office}
                                        onClick={() => setSelected(office)}
                                        className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center justify-between group ${selected === office
                                            ? 'bg-indigo-50 text-indigo-700 font-medium'
                                            : 'hover:bg-gray-50 text-gray-600'
                                            }`}
                                    >
                                        <span>{office}</span>
                                        {selected === office && (
                                            <Check className="w-5 h-5 text-indigo-600" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                <Building2 className="w-12 h-12 mb-2 opacity-20" />
                                <p>No se encontraron oficinas</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleConfirm}
                        disabled={!selected}
                        className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:shadow-none"
                    >
                        Confirmar Selección
                    </button>
                </div>
            </div>
        </div>
    );
}
