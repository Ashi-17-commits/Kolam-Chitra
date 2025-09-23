import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KolamCard } from '@/components/kolam-card';
import { kolams } from '@/lib/kolam-data';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { placeholderImages } from '@/lib/placeholder-images.json';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === "hero");

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Discover the Art of Kolam
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Explore, learn, and create beautiful, intricate Kolam patterns. A journey into South Indian heritage, mathematics, and art.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link
                    href="#explore"
                  >
                    <Button size="lg">
                      Explore Patterns
                      <ArrowRight className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
              {heroImage && (
                <div className="relative w-full h-full min-h-[300px] lg:min-h-full">
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="explore" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore the Kolam Gallery</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Each Kolam is a universe of story, symmetry, and spirit. Click on a pattern to learn its secrets and practice its form.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 pt-12">
              {kolams.map((kolam) => (
                <KolamCard key={kolam.id} kolam={kolam} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
