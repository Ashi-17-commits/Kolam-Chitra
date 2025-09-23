import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold font-headline tracking-tight text-foreground sm:text-6xl">About Kolam Canvas</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A project dedicated to the preservation, exploration, and creative reimagining of Kolam, a traditional form of drawing from Southern India.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-4xl lg:grid-cols-2">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground flex-grow">
              <p>Our mission is to bridge ancient artistic traditions and modern technology. We aim to create accessible digital tools to introduce the beauty and mathematical elegance of Kolam to a new generation of artists, enthusiasts, and learners worldwide.</p>
            </CardContent>
          </Card>
           <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline">Our Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground flex-grow">
               <ul className="list-disc list-inside space-y-2">
                <li><span className="font-semibold text-foreground">Preserve:</span> Digitally archive and document traditional Kolam patterns.</li>
                <li><span className="font-semibold text-foreground">Educate:</span> Provide an interactive platform for learning the stories and techniques behind Kolam.</li>
                <li><span className="font-semibold text-foreground">Inspire:</span> Use AI to generate unique Kolam variations, pushing the boundaries of this traditional art form.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
