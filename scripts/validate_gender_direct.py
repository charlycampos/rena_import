import gender_guesser.detector as gender
import json
import sys

def validate_gender_from_data(data):
    """
    Valida género directamente desde datos JSON sin necesidad de base de datos.
    """
    d = gender.Detector()
    results = []
    
    for i, person in enumerate(data):
        nombres = person.get('nombres', '')
        sexo = person.get('sexo', '')
        
        if not nombres or not sexo:
            continue
        
        # Extraer primer nombre y convertir a formato Title Case
        first_name = nombres.strip().split()[0] if nombres else ""
        if not first_name:
            continue
        
        # Convertir a Title Case (Primera letra mayúscula, resto minúsculas)
        first_name_formatted = first_name.capitalize()
        
        # Detectar género del nombre
        detected = d.get_gender(first_name_formatted)
        
        # Verificar inconsistencia solo con alta confianza
        is_inconsistent = False
        
        if detected == "male" and sexo.upper() in ["F", "FEMENINO", "MUJER"]:
            is_inconsistent = True
        elif detected == "female" and sexo.upper() in ["M", "MASCULINO", "HOMBRE"]:
            is_inconsistent = True
        
        if is_inconsistent:
            results.append({
                "rowIndex": i,
                "firstName": first_name,
                "registeredSex": sexo,
                "detectedGender": detected
            })
    
    return results

if __name__ == "__main__":
    # Leer datos JSON desde stdin
    input_data = sys.stdin.read()
    data = json.loads(input_data)
    
    # Validar
    inconsistencies = validate_gender_from_data(data)
    
    # Devolver resultados como JSON
    print(json.dumps(inconsistencies))
