import { NextResponse } from 'next/server';
import { db } from '@/db';

export async function GET() {
    try {
        const result = await db.all(`
            SELECT person_id, detected_gender, first_name
            FROM gender_validations 
            WHERE is_inconsistent = 1
        `);

        return NextResponse.json(result || []);
    } catch (error) {
        console.error('Error loading gender validations:', error);
        return NextResponse.json([], { status: 200 }); // Devolver array vacío en caso de error
    }
}
