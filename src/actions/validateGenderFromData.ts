"use server";

import { spawn } from "child_process";
import path from "path";

export async function validateGenderFromData(data: any[]) {
    return new Promise((resolve) => {
        try {
            const scriptPath = path.join(process.cwd(), "scripts", "validate_gender_direct.py");

            // Convertir datos a JSON
            const jsonData = JSON.stringify(data);

            // Ejecutar script Python
            const pythonProcess = spawn("python", [scriptPath]);

            let stdout = "";
            let stderr = "";

            // Capturar salida
            pythonProcess.stdout.on("data", (data) => {
                stdout += data.toString();
            });

            pythonProcess.stderr.on("data", (data) => {
                stderr += data.toString();
            });

            // Cuando termine
            pythonProcess.on("close", (code) => {
                if (code !== 0) {
                    console.error("Python stderr:", stderr);
                    resolve({
                        success: false,
                        error: `Python process exited with code ${code}: ${stderr}`,
                        inconsistencies: [],
                    });
                    return;
                }

                try {
                    // Parsear resultados JSON
                    const results = JSON.parse(stdout);
                    console.log(`🔍 Validación de género: ${results.length} inconsistencias encontradas`);

                    resolve({
                        success: true,
                        inconsistencies: results,
                    });
                } catch (error) {
                    console.error("Error parsing Python output:", error);
                    resolve({
                        success: false,
                        error: "Error parsing Python output",
                        inconsistencies: [],
                    });
                }
            });

            // Enviar datos JSON a stdin
            pythonProcess.stdin.write(jsonData);
            pythonProcess.stdin.end();

        } catch (error) {
            console.error("Error validating gender:", error);
            resolve({
                success: false,
                error: error instanceof Error ? error.message : "Error desconocido",
                inconsistencies: [],
            });
        }
    });
}
