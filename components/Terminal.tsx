"use client";

import { useEffect, useState } from "react";

interface TerminalLine {
  prompt: string;
  command: string;
  output?: string;
}

interface TerminalProps {
  lines: TerminalLine[];
  className?: string;
  animate?: boolean;
}

export default function Terminal({
  lines,
  className = "",
  animate = true,
}: TerminalProps) {
  const [visibleLines, setVisibleLines] = useState(animate ? 0 : lines.length);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (!animate) return;

    const timers: NodeJS.Timeout[] = [];

    lines.forEach((_, index) => {
      const timer = setTimeout(() => {
        setVisibleLines(index + 1);
      }, (index + 1) * 800);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [animate, lines]);

  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => setShowCursor((prev) => !prev), 530);
    return () => clearInterval(interval);
  }, [animate]);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-charcoal-border bg-charcoal-light/90 font-mono text-xs backdrop-blur-sm md:text-sm ${className}`}
      role="region"
      aria-label="Terminal output"
    >
      <div className="flex items-center gap-2 border-b border-charcoal-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <span className="ml-2 text-cream-dim">gitbake — zsh</span>
      </div>
      <div className="space-y-2 p-4">
        {lines.slice(0, visibleLines).map((line, index) => (
          <div key={index} className="animate-fade-in">
            <p>
              <span className="text-bakery">{line.prompt}</span>
              <span className="text-cream"> {line.command}</span>
            </p>
            {line.output && (
              <p className="mt-1 text-cream-muted">{line.output}</p>
            )}
          </div>
        ))}
        {animate && visibleLines < lines.length && (
          <span
            className={`inline-block h-4 w-2 bg-bakery ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
        {!animate && (
          <span className="inline-block h-4 w-2 animate-terminal-blink bg-bakery" />
        )}
      </div>
    </div>
  );
}
