"use server";

import { exec } from "child_process";
import { promisify } from "util";
import path from "path";

const execAsync = promisify(exec);

export async function validateGenderAction() {
    try {
        const dbPath = path.join(process.cwd(), "sqlite.db");
        const scriptPath = path.join(process.cwd(), "scripts", "validate_gender.py");

        // Ejecutar script Python
        const { stdout, stderr } = await execAsync(
            `python "${scriptPath}" "${dbPath}"`
        );

        if (stderr && !stderr.includes("WARNING")) {
            console.error("Python stderr:", stderr);
        }

        console.log("Python output:", stdout);

        return {
            success: true,
            message: "Validación de género completada",
            output: stdout,
        };
    } catch (error) {
        console.error("Error validating gender:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Error desconocido",
        };
    }
}
