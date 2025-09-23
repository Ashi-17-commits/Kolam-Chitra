import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Kolam } from '@/lib/types';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface KolamCardProps {
  kolam: Kolam;
}

export function KolamCard({ kolam }: KolamCardProps) {
  return (
    <Link href={`/kolam/${kolam.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:border-primary/50 group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={kolam.image.imageUrl}
              alt={kolam.image.description}
              data-ai-hint={kolam.image.imageHint}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <CardTitle className="text-lg font-headline mb-2">{kolam.name}</CardTitle>
          </div>
          <div className="mt-4 flex justify-end">
             <Button variant="ghost" size="sm" className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
