'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { kolams } from '@/lib/kolam-data';
import type { Kolam } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Volume2 } from 'lucide-react';

export default function LearnPage() {
  const [selectedKolam, setSelectedKolam] = useState<Kolam | null>(null);

  const handlePlayAudio = (e: React.MouseEvent, story: string) => {
    e.stopPropagation();
    // Placeholder for text-to-speech functionality
    const utterance = new SpeechSynthesisUtterance(story);
    speechSynthesis.speak(utterance);
    console.log("Playing audio for:", story);
  };

  const groupedKolams = useMemo(() => {
    return kolams.reduce((acc, kolam) => {
      const { complexity } = kolam;
      if (!acc[complexity]) {
        acc[complexity] = [];
      }
      acc[complexity].push(kolam);
      return acc;
    }, {} as Record<'simple' | 'intermediate' | 'advanced', Kolam[]>);
  }, []);

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
          Learn the Stories
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg leading-8 text-muted-foreground">
          Discover the rich cultural narratives and symbolism woven into each Kolam design.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline text-center capitalize">Simple</h2>
            {(groupedKolams['simple'] || []).map((kolam) => (
              <Card key={kolam.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-square relative">
                    <Image
                      src={kolam.image.imageUrl}
                      alt={kolam.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <Badge variant={kolam.complexity === 'simple' ? 'default' : kolam.complexity === 'intermediate' ? 'secondary' : 'destructive'} className="mb-2 capitalize">{kolam.complexity}</Badge>
                  <CardTitle className="font-headline text-2xl">{kolam.name}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-3">{kolam.story}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button onClick={() => setSelectedKolam(kolam)} className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
        <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline text-center capitalize">Intermediate</h2>
            {(groupedKolams['intermediate'] || []).map((kolam) => (
              <Card key={kolam.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-square relative">
                    <Image
                      src={kolam.image.imageUrl}
                      alt={kolam.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <Badge variant={kolam.complexity === 'simple' ? 'default' : kolam.complexity === 'intermediate' ? 'secondary' : 'destructive'} className="mb-2 capitalize">{kolam.complexity}</Badge>
                  <CardTitle className="font-headline text-2xl">{kolam.name}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-3">{kolam.story}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button onClick={() => setSelectedKolam(kolam)} className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
        <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline text-center capitalize">Advanced</h2>
            {(groupedKolams['advanced'] || []).map((kolam) => (
              <Card key={kolam.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-square relative">
                    <Image
                      src={kolam.image.imageUrl}
                      alt={kolam.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <Badge variant={kolam.complexity === 'simple' ? 'default' : kolam.complexity === 'intermediate' ? 'secondary' : 'destructive'} className="mb-2 capitalize">{kolam.complexity}</Badge>
                  <CardTitle className="font-headline text-2xl">{kolam.name}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-3">{kolam.story}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button onClick={() => setSelectedKolam(kolam)} className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </div>

      <Dialog open={!!selectedKolam} onOpenChange={(isOpen) => !isOpen && setSelectedKolam(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedKolam && (
            <>
              <DialogHeader>
                <div className="relative aspect-video mb-4">
                  <Image src={selectedKolam.image.imageUrl} alt={selectedKolam.name} fill className="object-cover rounded-md" />
                </div>
                <DialogTitle className="text-3xl font-headline">{selectedKolam.name}</DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">
                  {selectedKolam.story}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 flex justify-end">
                <Button variant="outline" onClick={(e) => handlePlayAudio(e, selectedKolam.story)}>
                  <Volume2 className="mr-2 h-4 w-4" />
                  Listen to Story
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
