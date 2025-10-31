'use client';

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { generateAiImage } from '@/ai/flows/generate-ai-image';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const { toast } = useToast();

  const handleGenerateImage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setImageUrl('');

    try {
      const result = await generateAiImage({ promptText: prompt });
      if (result.imageDataUri) {
        setImageUrl(result.imageDataUri);
      } else {
        throw new Error('Image generation failed to return a data URI.');
      }
    } catch (error) {
      console.error('Image generation error:', error);
      toast({
        title: 'Error Generating Image',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerateImage} className="flex items-center gap-2">
        <Input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A cute cat astronaut in space"
          disabled={isLoading}
          className="flex-1"
        />
        <Button type="submit" disabled={isLoading || !prompt.trim()}>
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          <span className="ml-2 hidden sm:inline">Generate</span>
        </Button>
      </form>

      <Card>
        <CardContent className="p-4">
          <div className="aspect-square w-full bg-muted rounded-md flex items-center justify-center">
            {isLoading && <Skeleton className="w-full h-full" />}
            {!isLoading && imageUrl && (
              <Image
                src={imageUrl}
                alt={prompt}
                width={512}
                height={512}
                className="rounded-md object-contain w-full h-full"
              />
            )}
            {!isLoading && !imageUrl && (
              <div className="text-center text-muted-foreground p-4">
                <ImageIcon className="mx-auto h-12 w-12" />
                <p className="mt-2 text-sm">Your generated image will appear here.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


function ImageIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      </svg>
    )
  }
