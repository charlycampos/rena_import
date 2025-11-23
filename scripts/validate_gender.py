import gender_guesser.detector as gender
import sqlite3
import sys

def validate_gender(db_path="sqlite.db"):
    """
    Valida la coherencia entre el sexo registrado y el nombre de la persona.
    Solo marca como inconsistente cuando hay alta confianza en la detección.
    """
    d = gender.Detector()
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Limpiar validaciones anteriores
    cursor.execute("DROP TABLE IF EXISTS gender_validations")
    
    # Crear tabla de validaciones
    cursor.execute("""
        CREATE TABLE gender_validations (
            person_id INTEGER PRIMARY KEY,
            is_inconsistent INTEGER,
            detected_gender TEXT,
            first_name TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    # Obtener datos de detained_persons
    cursor.execute("""
        SELECT id, nombres, sexo_id 
        FROM detained_persons
        WHERE nombres IS NOT NULL AND sexo_id IS NOT NULL
    """)
    
    results = []
    total_checked = 0
    inconsistencies_found = 0
    
    for row in cursor.fetchall():
        person_id, nombres, sexo_id = row
        total_checked += 1
        
        # Extraer primer nombre
        first_name = nombres.strip().split()[0] if nombres else ""
        if not first_name:
            continue
        
        # Detectar género del nombre
        detected = d.get_gender(first_name)
        
        # Obtener sexo registrado
        # Asumiendo: 1=Masculino, 2=Femenino (verificar con catalog_sexo)
        cursor.execute("SELECT codigo FROM catalog_sexo WHERE id = ?", (sexo_id,))
        sexo_row = cursor.fetchone()
        if not sexo_row:
            continue
            
        registered_sex = sexo_row[0]  # Código del sexo
        
        # Verificar inconsistencia solo con alta confianza
        is_inconsistent = False
        
        if detected == "male" and registered_sex in ["F", "2", "f"]:
            is_inconsistent = True
        elif detected == "female" and registered_sex in ["M", "1", "m"]:
            is_inconsistent = True
        
        if is_inconsistent:
            inconsistencies_found += 1
            cursor.execute("""
                INSERT INTO gender_validations 
                (person_id, is_inconsistent, detected_gender, first_name)
                VALUES (?, 1, ?, ?)
            """, (person_id, detected, first_name))
            
            results.append({
                "person_id": person_id,
                "nombre": first_name,
                "sexo_registrado": registered_sex,
                "sexo_detectado": detected
            })
    
    conn.commit()
    conn.close()
    
    print(f"✅ Validación completada:")
    print(f"   - Total personas verificadas: {total_checked}")
    print(f"   - Inconsistencias encontradas: {inconsistencies_found}")
    
    return results

if __name__ == "__main__":
    db_path = sys.argv[1] if len(sys.argv) > 1 else "sqlite.db"
    validate_gender(db_path)
