'use server';

import { DetainedPerson } from '@/lib/validation/schema';
import { generateTxtContent } from '@/lib/txt/generator';
import { getCatalogsForValidation } from './get-catalogs';

export async function generateTxt(data: DetainedPerson[]) {
    try {
        const catalogs = await getCatalogsForValidation();
        const content = generateTxtContent(data, catalogs);
        return { success: true, content };
    } catch (error) {
        console.error('Error generating TXT:', error);
        return { success: false, error: 'Failed to generate TXT file' };
    }
}
