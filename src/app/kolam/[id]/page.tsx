import { notFound } from 'next/navigation';
import { kolams } from '@/lib/kolam-data';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import KolamDetailView from '@/components/kolam-detail-view';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return kolams.map((kolam) => ({
    id: kolam.id,
  }));
}

export default function KolamPage({ params }: { params: { id: string } }) {
  const kolam = kolams.find((k) => k.id === params.id);

  if (!kolam) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 md:py-16 lg:py-20">
        <div className="container">
          <div className="mb-8">
            <Link href="/#explore">
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Gallery
              </Button>
            </Link>
          </div>
          <KolamDetailView kolam={kolam} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
