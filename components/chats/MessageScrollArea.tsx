"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface MessageScrollAreaProps {
  latestMessageId: string | undefined;
  className?: string;
  children: ReactNode;
}

export function MessageScrollArea({ latestMessageId, className = "", children }: MessageScrollAreaProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight;
  }, [latestMessageId]);

  return (
    <div ref={scrollAreaRef} className={`overflow-y-auto overscroll-contain ${className}`}>
      {children}
    </div>
  );
}
