import ExcelImport from '@/components/excel-import';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Sistema de Importación RENADESPPLE
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
            Sube los archivos Excel de la PNP para importar los datos de detenidos al sistema.
          </p>
        </div>

        <ExcelImport />
      </div>
    </main>
  );
}
