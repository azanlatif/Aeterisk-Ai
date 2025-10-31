'use server';

/**
 * @fileOverview An AI image generation flow.
 *
 * - generateAiImage - A function that generates an image based on a text prompt.
 * - GenerateAiImageInput - The input type for the generateAiImage function.
 * - GenerateAiImageOutput - The return type for the generateAiImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiImageInputSchema = z.object({
  promptText: z.string().describe('The text prompt for generating the image.'),
});
export type GenerateAiImageInput = z.infer<typeof GenerateAiImageInputSchema>;

const GenerateAiImageOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'The generated image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /* as data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. */
    ),
});
export type GenerateAiImageOutput = z.infer<typeof GenerateAiImageOutputSchema>;

export async function generateAiImage(input: GenerateAiImageInput): Promise<GenerateAiImageOutput> {
  return generateAiImageFlow(input);
}

const generateImagePrompt = ai.definePrompt({
  name: 'generateImagePrompt',
  input: {schema: GenerateAiImageInputSchema},
  output: {schema: GenerateAiImageOutputSchema},
  prompt: `Generate an image based on the following prompt: {{{promptText}}}`,
});

const generateAiImageFlow = ai.defineFlow(
  {
    name: 'generateAiImageFlow',
    inputSchema: GenerateAiImageInputSchema,
    outputSchema: GenerateAiImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.promptText,
    });

    return {imageDataUri: media.url!};
  }
);
