"use client";

import { useState, useRef, useEffect, type MouseEvent, type TouchEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Undo2, Sparkles, Trophy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from './ui/progress';

interface InteractiveCanvasProps {
  practicePath: string;
  solutionPath: string;
  viewBox: string;
}

const COMPLETION_THRESHOLD = 0.95; // 95% completion
const PROXIMITY_THRESHOLD = 15;

export function InteractiveCanvas({ practicePath, viewBox }: InteractiveCanvasProps) {
  const [userPaths, setUserPaths] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [achievementPoints, setAchievementPoints] = useState(0);
  const [completion, setCompletion] = useState(0);

  const svgRef = useRef<SVGSVGElement>(null);
  const solutionPathRef = useRef<SVGPathElement>(null);
  const { toast } = useToast();

  const getCoordinates = (event: MouseEvent | TouchEvent): { x: number; y: number } | null => {
    if (!svgRef.current) return null;

    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    
    if ('touches' in event) {
        if (event.touches.length > 0) {
            pt.x = event.touches[0].clientX;
            pt.y = event.touches[0].clientY;
        } else {
            return null;
        }
    } else {
        pt.x = event.clientX;
        pt.y = event.clientY;
    }

    const transformedPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    return { x: transformedPt.x, y: transformedPt.y };
  };

  const calculateScore = () => {
    if (!solutionPathRef.current || !svgRef.current) return { totalPoints: 0, percentage: 0 };
  
    const solutionLength = solutionPathRef.current.getTotalLength();
    if (solutionLength === 0) return { totalPoints: 0, percentage: 0 };

    let coveredLength = 0;
    const step = 5; 
    
    const userPathElements = svgRef.current.querySelectorAll('path.user-path');

    for (let i = 0; i < solutionLength; i += step) {
        const point = solutionPathRef.current.getPointAtLength(i);
        let isCovered = false;
        
        userPathElements.forEach(pathEl => {
            if (isCovered) return;
            const path = pathEl as SVGPathElement;
            const pathLength = path.getTotalLength();

            for (let j = 0; j < pathLength; j += step) {
                const userPoint = path.getPointAtLength(j);
                const distance = Math.sqrt(Math.pow(point.x - userPoint.x, 2) + Math.pow(point.y - userPoint.y, 2));

                if (distance < PROXIMITY_THRESHOLD) {
                    isCovered = true;
                    break;
                }
            }
        });

        if (isCovered) {
            coveredLength += step;
        }
    }

    const percentage = Math.min(coveredLength / solutionLength, 1);
    const totalPoints = Math.floor(percentage * 1000);
    return { totalPoints, percentage };
  };
  
  useEffect(() => {
      const { totalPoints, percentage } = calculateScore();
      setAchievementPoints(totalPoints);
      setCompletion(percentage * 100);

      if (percentage >= COMPLETION_THRESHOLD) {
        toast({
          title: 'Kolam Mastered!',
          description: 'You have beautifully traced the Kolam. Well done!',
        });
      }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPaths, toast]);

  const handleMouseDown = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    if (completion / 100 >= COMPLETION_THRESHOLD) return;
    const coords = getCoordinates(event);
    if (!coords) return;
    setIsDrawing(true);
    setCurrentPath(`M ${coords.x} ${coords.y}`);
  };

  const handleMouseMove = (event: MouseEvent | TouchEvent) => {
    if (!isDrawing) return;
    event.preventDefault();
    const coords = getCoordinates(event);
    if (!coords) return;
    setCurrentPath(prev => `${prev} L ${coords.x} ${coords.y}`);
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentPath.length > "M 0 0".length) { // Ensure it's not just a click
      setUserPaths(prev => [...prev, currentPath]);
    }
    setCurrentPath('');
  };
  
  const handleReset = () => {
    setUserPaths([]);
    setCurrentPath('');
  };

  const handleUndo = () => {
    setUserPaths(prev => prev.slice(0, -1));
  };


  return (
    <div className="flex flex-col items-center gap-4">
        <div className="w-full flex items-center gap-4 p-4 bg-secondary/30 rounded-lg">
            <div className="flex items-center gap-2 text-primary font-bold">
                <Trophy className="h-6 w-6" />
                <span className="text-lg">{achievementPoints} pts</span>
            </div>
            <Progress value={completion} className="w-full h-3" />
            <span className="text-sm font-medium text-muted-foreground w-20 text-right">{Math.round(completion)}%</span>
        </div>
      <div className="w-full aspect-square bg-card border-2 border-dashed rounded-lg touch-none overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={viewBox}
          className="w-full h-full cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        >
          {/* Solution path for calculations (hidden) */}
          <path ref={solutionPathRef} d={practicePath} fill="none" stroke="none" />

          {/* Practice Path */}
          <path
            d={practicePath}
            stroke="hsl(var(--primary) / 0.2)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray="8 8"
          />

          {/* User's completed paths */}
          {userPaths.map((path, i) => (
             <path
                key={i}
                d={path}
                className="user-path"
                stroke="hsl(var(--primary))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
          ))}

          {/* User's current drawing path */}
          {isDrawing && currentPath && (
             <path
                d={currentPath}
                className="user-path"
                stroke="hsl(var(--primary))"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
          )}
        </svg>
      </div>
      <div className="flex gap-2">
        <Button onClick={handleReset} variant="outline">
            <Sparkles className="mr-2 h-4 w-4" />
            Clear All
        </Button>
        <Button onClick={handleUndo} variant="secondary" disabled={userPaths.length === 0}>
          <Undo2 className="mr-2 h-4 w-4" />
          Undo
        </Button>
      </div>
    </div>
  );
}
