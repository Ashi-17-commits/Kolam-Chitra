"use client"

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SymmetryGuide } from '@/components/symmetry-guide';
import { BookOpen, PenSquare, Share2, Ruler } from 'lucide-react';
import type { Kolam } from '@/lib/types';

interface KolamDetailViewProps {
  kolam: Kolam;
}

export default function KolamDetailView({ kolam }: KolamDetailViewProps) {
  const [showSymmetry, setShowSymmetry] = useState(false);

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="flex flex-col gap-4">
        <Card className="overflow-hidden">
          <CardContent className="p-4 sm:p-6">
            <SymmetryGuide symmetries={kolam.geometry.symmetry} enabled={showSymmetry}>
              <div className="aspect-square relative">
                <Image
                  src={kolam.image.imageUrl}
                  alt={kolam.image.description}
                  data-ai-hint={kolam.image.imageHint}
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </SymmetryGuide>
          </CardContent>
        </Card>
        <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
          <div className="flex items-center space-x-2">
            <Ruler className="h-5 w-5 text-primary" />
            <Label htmlFor="symmetry-toggle" className="font-semibold">Show Symmetry Guide</Label>
          </div>
          <Switch
            id="symmetry-toggle"
            checked={showSymmetry}
            onCheckedChange={setShowSymmetry}
          />
        </div>
      </div>
      <div className="flex flex-col space-y-6">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold font-headline mb-2">{kolam.name}</h1>
        </div>

        <div className="flex items-center gap-2">
            <Link href={`/kolam/${kolam.id}/practice`}>
              <Button size="lg">
                <PenSquare className="mr-2 h-5 w-5" />
                Practice this Kolam
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              <Share2 className="mr-2 h-5 w-5" />
              Share
            </Button>
        </div>

        <Tabs defaultValue="story" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="story">
                <BookOpen className="mr-2 h-4 w-4"/>
                Cultural Story
            </TabsTrigger>
            <TabsTrigger value="geometry">
                <Ruler className="mr-2 h-4 w-4"/>
                Geometry
            </TabsTrigger>
          </TabsList>
          <TabsContent value="story" className="mt-4 prose prose-lg max-w-none">
            <p>{kolam.story}</p>
          </TabsContent>
          <TabsContent value="geometry" className="mt-4 prose prose-lg max-w-none">
            <p>{kolam.geometry.description}</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
