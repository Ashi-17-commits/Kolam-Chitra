import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SiteLogo } from '@/components/layout/site-logo';
import { ArrowRight, Palette, PencilRuler } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 md:py-32 lg:py-40">
      <div className="relative flex items-center justify-center mb-8">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl w-64 h-64"></div>
        <SiteLogo className="w-24 h-24 relative" />
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
        Blending Tradition with Technology
      </h1>
      <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
        Explore, create, and learn about the timeless art of Kolam. Our tools bring ancient patterns to life with a modern touch.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/practice">
          <Button size="lg">
            <PencilRuler className="mr-2" />
            Try Drawing
          </Button>
        </Link>
        <Link href="/learn">
          <Button size="lg" variant="secondary">
            Learn Kolam
          </Button>
        </Link>
        <Link href="/generate">
          <Button size="lg" variant="outline">
            <Palette className="mr-2" />
            Generate Variations
          </Button>
        </Link>
      </div>
    </div>
  );
}
