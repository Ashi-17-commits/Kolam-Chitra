import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { kolams } from '@/lib/kolam-data';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { InteractiveCanvas } from '@/components/interactive-canvas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function PracticePage({ params }: { params: { id: string } }) {
  const kolam = kolams.find((k) => k.id === params.id);

  if (!kolam) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto py-12 md:py-16 px-4">
        <div className="mb-8">
            <Link href={`/kolam/${kolam.id}`}>
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Details
              </Button>
            </Link>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-headline">Practice: {kolam.name}</CardTitle>
                <CardDescription>Trace the pattern to learn its form. Earn points for accuracy and completion!</CardDescription>
            </CardHeader>
            <CardContent>
                <InteractiveCanvas
                    practicePath={kolam.practiceSvgPath}
                    solutionPath={kolam.svgPath}
                    viewBox={kolam.viewBox}
                />
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
