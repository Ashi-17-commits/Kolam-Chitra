"use client";

import { useState, useRef, type MouseEvent, type TouchEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Undo2, Sparkles } from 'lucide-react';

interface InteractiveCanvasProps {
  practicePath: string;
  solutionPath: string;
  viewBox: string;
}

export function InteractiveCanvas({ practicePath, viewBox }: InteractiveCanvasProps) {
  const [userPaths, setUserPaths] = useState<string[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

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

  const handleMouseDown = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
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
