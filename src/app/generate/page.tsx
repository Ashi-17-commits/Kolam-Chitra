'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Lightbulb, Microscope } from 'lucide-react';
import { analyzeAndGenerateKolam, type KolamAnalysisOutput } from '@/ai/flows/kolam-ai-flow';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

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

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('Analyze this Kolam and suggest new designs inspired by its geometry.');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<KolamAnalysisOutput | null>(null);
  const [complexity, setComplexity] = useState([50]);
  const [symmetry, setSymmetry] = useState('any');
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
    if (!imageFile) {
      toast({
        variant: 'destructive',
        title: 'Missing Image',
        description: 'Please upload an image to generate variations.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const photoDataUri = await fileToDataUri(imageFile);
      // Include filter values in the prompt for the AI
      const fullPrompt = `${prompt} \n\n---
      Generation constraints:
      Complexity: ${complexity[0]} out of 100.
      Symmetry: ${symmetry}.
      ---`;

      const output = await analyzeAndGenerateKolam({ photoDataUri, prompt: fullPrompt });
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description:
          'Something went wrong while generating variations. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold font-headline">Generate Variations</h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
          Upload a Kolam image, adjust the parameters, and let our AI inspire new creations.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
        <div className="md:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
                <CardDescription>Set your creative parameters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="kolam-image">Upload Kolam</Label>
                  <Input id="kolam-image" type="file" accept="image/*" onChange={handleFileChange} />
                </div>

                {imagePreview && (
                  <div className="aspect-square relative w-full border rounded-lg overflow-hidden">
                    <Image src={imagePreview} alt="Kolam preview" fill className="object-cover" />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="prompt">Creative Prompt (Optional)</Label>
                  <Textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Make it more floral..."
                  />
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Complexity: {complexity[0]}</Label>
                        <Slider value={complexity} onValueChange={setComplexity} max={100} step={1} />
                    </div>
                    <div className="space-y-2">
                        <Label>Symmetry</Label>
                        <Select value={symmetry} onValueChange={setSymmetry}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select symmetry" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                <SelectItem value="rotational">Rotational</SelectItem>
                                <SelectItem value="reflectional">Reflectional</SelectItem>
                                <SelectItem value="asymmetric">Asymmetric</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <Button onClick={handleSubmit} disabled={isLoading || !imageFile} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
        </div>

        <div className="md:col-span-8">
            <Card className="min-h-full">
              <CardHeader>
                <CardTitle>Generated Variations</CardTitle>
                <CardDescription>New Kolam designs inspired by your input will appear here.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading && (
                   <div className="flex flex-col items-center justify-center h-96 text-center">
                      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                      <p className="text-muted-foreground">The AI is creating... this may take a moment.</p>
                   </div>
                )}
                
                {result && (
                  <div className='space-y-8'>
                    <div>
                      <h3 className="text-xl font-semibold font-headline flex items-center mb-2">
                        <Microscope className="mr-2 h-5 w-5 text-primary" />
                        Analysis of Original
                      </h3>
                      <p className="text-muted-foreground whitespace-pre-wrap">{result.analysis}</p>
                    </div>
                     <div>
                      <h3 className="text-xl font-semibold font-headline flex items-center mb-4">
                        <Lightbulb className="mr-2 h-5 w-5 text-primary" />
                        New Design Suggestions
                      </h3>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {result.suggestions.map((suggestion, index) => (
                          <div key={index} className="p-4 bg-secondary/10 rounded-lg border">
                            <h4 className="font-bold">{suggestion.name}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{suggestion.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {!isLoading && !result && (
                  <div className="flex items-center justify-center h-96 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                    <p>Your generated variations will be displayed here.</p>
                  </div>
                )}
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
