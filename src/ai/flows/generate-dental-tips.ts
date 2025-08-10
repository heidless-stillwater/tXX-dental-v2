'use server';

/**
 * @fileOverview An AI agent for generating dental care tips.
 *
 * - generateDentalTips - A function that generates dental care tips.
 * - GenerateDentalTipsInput - The input type for the generateDentalTips function.
 * - GenerateDentalTipsOutput - The return type for the generateDentalTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDentalTipsInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query for dental care tips. Leave blank to get general tips."),
  website: z.string().optional().describe('The website URL.'),
  email: z.string().optional().describe('The email address.'),
  address: z.string().optional().describe('The physical address.'),
  phone: z.string().optional().describe('The phone number.'),
});
export type GenerateDentalTipsInput = z.infer<typeof GenerateDentalTipsInputSchema>;

const GenerateDentalTipsOutputSchema = z.object({
  tips: z.string().describe('AI-generated dental care tips.'),
});
export type GenerateDentalTipsOutput = z.infer<typeof GenerateDentalTipsOutputSchema>;

export async function generateDentalTips(input: GenerateDentalTipsInput): Promise<GenerateDentalTipsOutput> {
  return generateDentalTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDentalTipsPrompt',
  input: {schema: GenerateDentalTipsInputSchema},
  output: {schema: GenerateDentalTipsOutputSchema},
  prompt: `You are a helpful AI assistant providing dental care tips to users.

  Answer the following question based on the context, if any:
  {{query}}

  Here is contact information for the dental practice, include it only if relevant:
  Website: {{website}}
  Email: {{email}}
  Address: {{address}}
  Phone: {{phone}}

  Provide concise and practical advice.
  `,
});

const generateDentalTipsFlow = ai.defineFlow(
  {
    name: 'generateDentalTipsFlow',
    inputSchema: GenerateDentalTipsInputSchema,
    outputSchema: GenerateDentalTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
