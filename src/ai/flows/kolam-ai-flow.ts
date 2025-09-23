'use server';
/**
 * @fileOverview A Kolam analysis and generation AI agent.
 *
 * - analyzeAndGenerateKolam - A function that handles the Kolam analysis and generation process.
 * - KolamAnalysisInput - The input type for the analyzeAndGenerateKolam function.
 * - KolamAnalysisOutput - The return type for the analyzeAndGenerateKolam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KolamAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a Kolam, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  prompt: z.string().describe('The user prompt for analysis and generation.'),
});
export type KolamAnalysisInput = z.infer<typeof KolamAnalysisInputSchema>;

const KolamSuggestionSchema = z.object({
  name: z.string().describe('The name of the suggested new Kolam design.'),
  description: z.string().describe('A brief description of the new design concept.'),
  image: z.string().describe('The generated image of the new Kolam design as a data URI.'),
});

const KolamAnalysisOutputSchema = z.object({
  analysis: z.string().describe("The AI's analysis of the Kolam's geometry, symmetry, and style."),
  suggestions: z.array(KolamSuggestionSchema).describe("A list of suggestions for new Kolam designs based on the analysis.")
});
export type KolamAnalysisOutput = z.infer<typeof KolamAnalysisOutputSchema>;

export async function analyzeAndGenerateKolam(input: KolamAnalysisInput): Promise<KolamAnalysisOutput> {
  return kolamAnalysisFlow(input);
}

const analysisPrompt = ai.definePrompt({
  name: 'kolamAnalysisPrompt',
  input: {schema: KolamAnalysisInputSchema},
  output: {schema: KolamAnalysisOutputSchema},
  prompt: `You are a master Kolam artist and geometrician. Your task is to analyze a user-submitted Kolam image and then generate creative suggestions for new designs.

**Analysis:**
1.  Examine the provided image of the Kolam.
2.  Identify its core geometric principles: dot grid (if any), types of lines (straight, curved, loops), and overall structure.
3.  Describe the symmetries present (e.g., rotational, reflectional).
4.  Comment on its style and potential cultural significance.
5.  Provide this in the 'analysis' field.

**Generation:**
1.  Based on your analysis, brainstorm three distinct and creative new Kolam design ideas.
2.  For each suggestion, provide a unique name and a short, inspiring description.
3.  The suggestions should be variations or evolutions of the original's geometric and stylistic themes. For example, you could suggest combining it with another form, altering the symmetry, or introducing a new motif.
4.  Do not generate images yet. That will be done in a later step.
5.  Populate the 'suggestions' array with these ideas, leaving the 'image' field empty for now.

User's Request: {{{prompt}}}
Kolam Image: {{media url=photoDataUri}}`,
});

const kolamAnalysisFlow = ai.defineFlow(
  {
    name: 'kolamAnalysisFlow',
    inputSchema: KolamAnalysisInputSchema,
    outputSchema: KolamAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analysisPrompt(input);
    if (!output) {
      throw new Error('Analysis prompt failed to produce output.');
    }

    const imageGenerationPromises = output.suggestions.map(async (suggestion) => {
        const { media } = await ai.generate({
          model: 'googleai/imagen-4.0-fast-generate-001',
          prompt: `Generate a minimalist, elegant Kolam design based on this concept: "${suggestion.name}: ${suggestion.description}". The design should be a clean, white line drawing on a plain, dark terracotta background. Focus on the geometric purity of the form.`,
          config: {
            aspectRatio: '1:1',
          }
        });
        return {
            ...suggestion,
            image: media.url!,
        };
    });

    const suggestionsWithImages = await Promise.all(imageGenerationPromises);

    return {
        ...output,
        suggestions: suggestionsWithImages,
    };
  }
);
