import { db } from "../src/db";
import { sql } from "drizzle-orm";

async function main() {
    console.log("🗑️ Dropping catalog_tipos_libertad...");
    try {
        db.run(sql`DROP TABLE IF EXISTS catalog_tipos_libertad`);
        console.log("✅ Dropped!");
    } catch (error) {
        console.error("❌ Error dropping table:", error);
    }
}

main();
