# Guía de Integración - Validación de Género

## ✅ Completado

1. **Script Python** (`scripts/validate_gender.py`)
   - Instalada librería `gender-guesser`
   - Script funcional que valida nombres vs sexo
   - Crea tabla `gender_validations` automáticamente
   - Se limpia en cada ejecución

2. **Server Action** (`src/actions/validateGender.ts`)
   - Ejecuta el script Python desde Next.js
   - Maneja errores correctamente

## 📋 Pasos para Integrar en el Frontend

### Paso 1: Ejecutar Validación Después de Importar

En `src/components/excel-import.tsx`, después de importar datos, ejecutar:

```typescript
import { validateGenderAction } from '@/actions/validateGender';

// Después de importar exitosamente
const genderValidation = await validateGenderAction();
console.log('Validación de género:', genderValidation);
```

### Paso 2: Cargar Validaciones en ValidationTable

En `src/components/validation-table.tsx`, agregar estado para validaciones:

```typescript
// Línea ~23, después de const [results, setResults]
const [genderValidations, setGenderValidations] = useState<Set<number>>(new Set());

// Línea ~64, en el useEffect que carga catálogos
useEffect(() => {
    // Cargar validaciones de género
    fetch('/api/gender-validations')  // Necesitas crear este endpoint
        .then(res => res.json())
        .then(data => {
            const invalidIds = new Set(data.map((v: any) => v.person_id));
            setGenderValidations(invalidIds);
        });
}, []);
```

### Paso 3: Crear API Route para Leer Validaciones

Crear `src/app/api/gender-validations/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { db } from '@/db';
import { sql } from 'drizzle-orm';

export async function GET() {
    try {
        const validations = await db.all(sql`
            SELECT person_id, detected_gender 
            FROM gender_validations 
            WHERE is_inconsistent = 1
        `);
        
        return NextResponse.json(validations);
    } catch (error) {
        return NextResponse.json({ error: 'Error loading validations' }, { status: 500 });
    }
}
```

### Paso 4: Resaltar Celda de SEXO en Rojo

En `validation-table.tsx`, modificar la renderización de la celda de sexo:

```typescript
// Línea ~482-558, dentro del map de columns
{columns.map((col) => {
    const value = result.data[col.key as keyof ValidationResult['data']] || '';
    const error = getFieldError(result, col.key as keyof ValidationResult['data']);
    const hasError = !!error;
    
    // NUEVO: Detectar si es campo sexo con inconsistencia de género
    const hasGenderIssue = col.key === 'sexo' && genderValidations.has(result.rowIndex);
    
    const isEditing = editingCell?.rowIndex === result.rowIndex && editingCell?.field === col.key;

    return (
        <td
            key={col.key}
            onClick={() => {
                // ... código existente ...
                
                // NUEVO: Permitir edición en sexo con problema de género
                if (hasGenderIssue && !isEditing) {
                    handleCellClick(result, col.key as keyof ValidationResult['data'], col.label);
                }
            }}
            className={cn(
                "px-4 py-2.5 text-sm border-r border-gray-50 last:border-0 whitespace-nowrap relative transition-all",
                hasError
                    ? "bg-red-50/60 text-red-900 font-medium cursor-pointer hover:bg-red-100"
                    : hasGenderIssue  // NUEVO
                        ? "bg-red-100 text-red-900 font-medium cursor-pointer hover:bg-red-200 ring-2 ring-red-300"
                        : // ... resto de condiciones ...
            )}
        >
            {isEditing ? (
                // ... código de edición existente ...
            ) : (
                <div className="flex items-center justify-between gap-2">
                    <span className="truncate max-w-[200px]">
                        {value || <span className="text-gray-300 italic text-xs">Vacío</span>}
                    </span>
                    {hasGenderIssue && (  // NUEVO: Icono de advertencia
                        <div className="flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                            <span className="text-[10px] text-red-600 font-bold">VERIFICAR</span>
                        </div>
                    )}
                    {hasError && (
                        // ... código de error existente ...
                    )}
                </div>
            )}
        </td>
    );
})}
```

## 🎯 Resultado Final

Cuando el usuario importe un archivo:

1. Se importan los datos a `detained_persons`
2. Se ejecuta automáticamente `validate_gender.py`
3. Se guardan inconsistencias en `gender_validations`
4. La grilla carga las validaciones
5. **Solo las celdas de SEXO con inconsistencia se pintan en ROJO**
6. Usuario puede hacer clic y corregir
7. Al guardar, el rojo desaparece

## 🔧 Archivos Creados

- ✅ `scripts/validate_gender.py` - Script de validación
- ✅ `src/actions/validateGender.ts` - Server Action
- ⏳ `src/app/api/gender-validations/route.ts` - API para leer validaciones (pendiente)
- ⏳ Modificaciones en `validation-table.tsx` (pendiente)

## 📝 Notas Importantes

1. La tabla `gender_validations` se limpia automáticamente en cada importación
2. Solo se marcan inconsistencias con **alta confianza** (male/female)
3. Nombres ambiguos no se marcan
4. La validación es **no bloqueante** - el usuario puede ignorarla si lo desea
