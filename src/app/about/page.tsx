import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">About Kolam AI</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Kolam AI is a project dedicated to the preservation, exploration, and creative reimagining of Kolam, a traditional form of drawing practiced in Southern India.
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-2xl lg:max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>Our mission is to bridge the gap between ancient artistic traditions and modern technology. We believe that by creating accessible digital tools, we can introduce the beauty and mathematical elegance of Kolam to a new generation of artists, enthusiasts, and learners worldwide.</p>
            <p>We aim to:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><span className="font-semibold text-foreground">Preserve:</span> Digitally archive and document traditional Kolam patterns and their cultural significance.</li>
              <li><span className="font-semibold text-foreground">Educate:</span> Provide an interactive and engaging platform for people to learn about the stories, techniques, and mathematical principles behind Kolam.</li>
              <li><span className="font-semibold text-foreground">Inspire:</span> Use artificial intelligence to generate new, unique Kolam variations, pushing the boundaries of this traditional art form while respecting its roots.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
