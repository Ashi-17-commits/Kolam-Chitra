import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SiteLogo } from '@/components/layout/site-logo';
import { ArrowRight, BookOpen, Brush, Wand2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { kolams } from '@/lib/kolam-data';

const features = [
  {
    icon: <Brush className="w-8 h-8 text-primary" />,
    title: 'Interactive Practice',
    description: 'Trace and perfect traditional Kolam patterns on a digital canvas with guided assistance.',
    href: '/practice',
    cta: 'Start Drawing',
  },
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: 'Cultural Stories',
    description: 'Explore the rich history, symbolism, and stories behind each unique Kolam design.',
    href: '/learn',
    cta: 'Discover Stories',
  },
  {
    icon: <Wand2 className="w-8 h-8 text-primary" />,
    title: 'AI Generations',
    description: 'Use AI to generate new, inspiring Kolam variations based on traditional geometric rules.',
    href: '/generate',
    cta: 'Generate Art',
  },
];

export default function Home() {
  const displayedKolams = kolams.slice(0, 3); // Displaying first 3 kolams

  return (
    <>
      <section 
        className="relative flex flex-col items-center justify-center text-center py-20 md:py-32 lg:py-40 px-4 text-white overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1739242895556-b1750c6f25de?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a29sYW18ZW58MHx8MHx8fDA%3D')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl w-72 h-72"></div>
            <SiteLogo className="w-28 h-28 relative" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline">
            KolamChitra
            </h1>
            <p className="max-w-3xl mx-auto text-gray-200 md:text-xl mb-8 font-bold">
            Blending Tradition with Technology. Explore, create, and learn about the timeless art of Kolam.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
            <Link href="/practice">
                <Button size="lg">
                <Brush className="mr-2" />
                Start Drawing
                </Button>
            </Link>
            <Link href="/learn">
                <Button size="lg" variant="secondary">
                <BookOpen className="mr-2" />
                Explore Designs
                </Button>
            </Link>
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/5">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Features</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Our platform provides a unique set of tools to engage with the art of Kolam.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center flex flex-col">
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Link href={feature.href}>
                    <Button variant="outline" className="w-full">
                      {feature.cta} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Explore Our Designs</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Discover a selection of beautiful, traditional Kolam designs from our collection.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedKolams.map((kolam) => (
              <Card key={kolam.id} className="overflow-hidden group">
                <CardHeader className="p-0">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={kolam.image.imageUrl}
                      alt={kolam.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-2xl">{kolam.name}</CardTitle>
                  <CardDescription className="mt-2 line-clamp-2">{kolam.story}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                    <Link href={`/learn`}>
                        <Button variant="outline" className="w-full">
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
              </Card>
            ))}
          </div>
           <div className="mt-12 text-center">
            <Link href="/learn">
              <Button size="lg">
                View Full Gallery <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
