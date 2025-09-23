'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Lightbulb, Microscope } from 'lucide-react';
import { analyzeAndGenerateKolam, type KolamAnalysisOutput } from '@/ai/flows/kolam-ai-flow';

const fileToDataUri = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(file);
  });
};

export default function StudioPage() {
  const [prompt, setPrompt] = useState('Analyze this Kolam and suggest new designs inspired by its geometry.');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<KolamAnalysisOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!imageFile || !prompt) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please upload an image and provide a prompt.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const photoDataUri = await fileToDataUri(imageFile);
      const output = await analyzeAndGenerateKolam({ photoDataUri, prompt });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description:
          'Something went wrong while analyzing the Kolam. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 md:py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold font-headline">Kolam AI Studio</h1>
            <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
              Upload a Kolam image, and let our AI analyze its geometry and inspire new creations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <Card>
              <CardHeader>
                <CardTitle>1. Upload Your Kolam</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="kolam-image">Kolam Image</Label>
                  <Input id="kolam-image" type="file" accept="image/*" onChange={handleFileChange} />
                </div>

                {imagePreview && (
                  <div className="aspect-square relative w-full border rounded-lg overflow-hidden">
                    <Image src={imagePreview} alt="Kolam preview" fill className="object-cover" />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="prompt">Your Request</Label>
                  <Textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Analyze the symmetry and suggest a version with a floral motif."
                  />
                </div>

                <Button onClick={handleSubmit} disabled={isLoading || !imageFile} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Analyze & Generate
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. AI Results</CardTitle>
                <CardDescription>Analysis and design suggestions will appear here.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading && (
                   <div className="flex flex-col items-center justify-center h-full text-center">
                      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                      <p className="text-muted-foreground">The AI is thinking... this may take a moment.</p>
                   </div>
                )}
                
                {result && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold font-headline flex items-center mb-2">
                        <Microscope className="mr-2 h-5 w-5 text-primary" />
                        Geometric Analysis
                      </h3>
                      <p className="text-muted-foreground whitespace-pre-wrap">{result.analysis}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold font-headline flex items-center mb-4">
                        <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                        New Design Suggestions
                      </h3>
                      <div className="space-y-4">
                        {result.suggestions.map((suggestion, index) => (
                          <div key={index} className="p-4 bg-secondary/50 rounded-lg">
                            <div className="aspect-square relative w-full border rounded-lg overflow-hidden mb-4">
                               <Image src={suggestion.image} alt={suggestion.name} fill className="object-cover" />
                            </div>
                            <h4 className="font-bold">{suggestion.name}</h4>
                            <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {!isLoading && !result && (
                  <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                    <p>Your analysis results will be displayed here.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
