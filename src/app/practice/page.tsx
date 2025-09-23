'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Repeat, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DOTS = [
    { id: '1-1', x: 100, y: 100 }, { id: '1-2', x: 250, y: 100 }, { id: '1-3', x: 400, y: 100 },
    { id: '2-1', x: 100, y: 250 }, { id: '2-2', x: 250, y: 250 }, { id: '2-3', x: 400, y: 250 },
    { id: '3-1', x: 100, y: 400 }, { id: '3-2', x: 250, y: 400 }, { id: '3-3', x: 400, y: 400 },
];

export default function PracticePage() {
    const [lines, setLines] = useState<{ start: string; end: string }[]>([]);
    const [drawing, setDrawing] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const { toast } = useToast();

    const handleDotClick = (dotId: string) => {
        if (!drawing) {
            setDrawing(dotId);
        } else {
            if (drawing !== dotId && !lines.some(l => (l.start === drawing && l.end === dotId) || (l.start === dotId && l.end === drawing))) {
                setLines([...lines, { start: drawing, end: dotId }]);
            }
            setDrawing(null);
        }
    };
    
    const handleSubmit = () => {
        // Mock scoring logic
        const newScore = Math.min(100, lines.length * 10);
        setScore(newScore);

        toast({
            title: "Drawing Submitted!",
            description: `You scored ${newScore} points. Keep practicing!`,
        });
    };
    
    const handleReset = () => {
        setLines([]);
        setDrawing(null);
        setScore(0);
    }

    const getDotCoords = (dotId: string) => DOTS.find(d => d.id === dotId);

    return (
        <div className="container py-12 md:py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl lg:text-5xl font-bold font-headline">Practice Canvas</h1>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                    Connect the dots to create a Kolam. Your accuracy will be scored.
                </p>
            </div>
            <div className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-4 lg:col-span-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Score</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center space-y-4">
                            <div className="relative w-32 h-32 mx-auto">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                    <path
                                        className="stroke-current text-gray-200"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        strokeWidth="3"
                                    />
                                    <path
                                        className="stroke-current text-primary"
                                        strokeDasharray={`${score}, 100`}
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        transform="rotate(90 18 18)"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-3xl font-bold">{score}</span>
                                </div>
                            </div>
                            <Progress value={score} className="h-2" />
                            <p className="text-sm text-muted-foreground">Keep going!</p>
                        </CardContent>
                    </Card>
                    <div className="mt-4 space-y-2">
                         <Button onClick={handleSubmit} className="w-full">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Submit Drawing
                        </Button>
                        <Button onClick={handleReset} variant="outline" className="w-full">
                            <Repeat className="mr-2 h-4 w-4" />
                            Reset
                        </Button>
                    </div>
                </div>
                <div className="md:col-span-8 lg:col-span-9">
                    <Card>
                        <CardContent className="p-4">
                            <div className="aspect-square w-full bg-background rounded-lg touch-none overflow-hidden relative border-2 border-dashed">
                                <svg viewBox="0 0 500 500" className="w-full h-full">
                                    {lines.map((line, i) => {
                                        const start = getDotCoords(line.start);
                                        const end = getDotCoords(line.end);
                                        if (!start || !end) return null;
                                        return (
                                            <line key={i} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="hsl(var(--secondary))" strokeWidth="4" strokeLinecap="round" />
                                        )
                                    })}
                                    {DOTS.map(dot => (
                                        <circle
                                            key={dot.id}
                                            cx={dot.x}
                                            cy={dot.y}
                                            r="8"
                                            fill={drawing === dot.id ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
                                            onClick={() => handleDotClick(dot.id)}
                                            className="cursor-pointer hover:opacity-80 transition-colors"
                                        />
                                    ))}
                                </svg>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
