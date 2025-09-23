import { cn } from "@/lib/utils";
import type { KolamSymmetry } from "@/lib/types";
import type { ReactNode } from "react";

interface SymmetryGuideProps {
  symmetries: KolamSymmetry[];
  enabled: boolean;
  children: ReactNode;
}

const lineStyle = "absolute bg-accent/70";

export function SymmetryGuide({ symmetries, enabled, children }: SymmetryGuideProps) {

  const renderSymmetryLine = (symmetry: KolamSymmetry, index: number) => {
    switch (symmetry) {
      case 'vertical':
        return <div key={index} className={cn(lineStyle, "w-0.5 h-full top-0 left-1/2 -translate-x-1/2")} />;
      case 'horizontal':
        return <div key={index} className={cn(lineStyle, "h-0.5 w-full left-0 top-1/2 -translate-y-1/2")} />;
      case 'diagonal-right':
        return <div key={index} className={cn(lineStyle, "h-0.5 w-[141.42%] left-[-20.71%] top-1/2 -translate-y-1/2 rotate-45")} />;
      case 'diagonal-left':
        return <div key={index} className={cn(lineStyle, "h-0.5 w-[141.42%] left-[-20.71%] top-1/2 -translate-y-1/2 -rotate-45")} />;
      case 'point':
        return <div key={index} className={cn("absolute w-2 h-2 rounded-full bg-accent left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2")} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full">
      {children}
      {enabled && (
        <div className="absolute inset-0 pointer-events-none">
          {symmetries.map(renderSymmetryLine)}
        </div>
      )}
    </div>
  );
}
