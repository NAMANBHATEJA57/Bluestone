"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Play, Pause, Clock, ChevronLeft, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const transcriptText = "Good morning team. Today we're launching our new diamond collection across all showrooms. The collection features contemporary designs targeting the 25-35 age group. Please focus on upselling matching earrings and pendants with every engagement ring inquiry...";
const transcriptWords = transcriptText.split(" ");
const baseHeights = [12, 16, 20, 24, 32, 24, 16, 28, 20, 16, 12, 16, 24, 20, 16, 28, 20, 12, 16, 20, 16, 12, 8, 12];

export default function AnnouncementPage() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); 
  const [isTranscriptExpanded, setIsTranscriptExpanded] = useState(false);
  const [waveHeights, setWaveHeights] = useState(baseHeights);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      setIsTranscriptExpanded(true); // Auto expand transcript
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.4;
        });
        
        // Make the waveform dance
        setWaveHeights(baseHeights.map(h => h * (0.6 + Math.random() * 0.6)));
      }, 100);
    } else {
      // Reset waveform to static base heights when paused
      setWaveHeights(baseHeights);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleComplete = () => {
    toast.success("Announcement marked as completed");
    router.push("/task-success");
  };

  const handleReplay = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  const highlights = [
    "New diamond collection launches today",
    "Focus on upselling matching earrings",
    "Updated exchange policy"
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F6] pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#e5e7eb] h-[56px] px-[16px] flex items-center justify-between">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-[#1e4e8c] font-semibold text-[16px]"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>
        <h1 className="font-bold text-[16px] absolute left-1/2 -translate-x-1/2">
          Announcement
        </h1>
        <div className="w-16" /> {/* Placeholder */}
      </header>
      
      <main className="p-4 max-w-md mx-auto">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-6">
          <h1 className="text-[22px] font-bold text-[#1a1a1a]">Today's Announcement</h1>
          
          {/* Info Card */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <p className="text-[14px] text-[#6b7280]">
                Category: <span className="font-bold text-[#1a1a1a]">Store Operations</span>
              </p>
              <div className="px-2 py-1 rounded-md bg-[#fffbeb] border border-[#fef3c7]">
                <p className="text-[11px] font-bold text-[#c7a15a] uppercase">MEDIUM PRIORITY</p>
              </div>
            </div>
            
            <div className="h-px w-full bg-[#e5e7eb]" />
            
            <div className="flex justify-between items-center text-[13px] text-[#6b7280]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <p>Duration: <span className="font-bold text-[#1a1a1a]">2 min 35 sec</span></p>
              </div>
              <p>Published: <span className="font-bold text-[#1a1a1a]">9:00 AM Today</span></p>
            </div>
          </div>

          {/* Audio Player Card */}
          <div className="p-6 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col items-center">
            <button 
              className={cn(
                "w-14 h-14 bg-[#1e4e8c] rounded-full flex items-center justify-center text-white mb-6 active:scale-95 transition-all shadow-md",
                isPlaying && "shadow-lg scale-105"
              )}
              onClick={() => {
                if (progress >= 100) setProgress(0);
                setIsPlaying(!isPlaying);
              }}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
            
            {/* Visual Waveform */}
            <div className="flex items-center justify-center gap-[3px] h-10 mb-6">
              {waveHeights.map((h, i) => {
                const isPlayed = (i / waveHeights.length) * 100 <= progress;
                return (
                  <div
                    key={i}
                    className={cn(
                      "w-[3px] rounded-full transition-colors duration-200",
                      isPlayed ? "bg-[#1e4e8c]" : "bg-[#e5e7eb]"
                    )}
                    style={{ 
                      height: `${Math.min(40, h)}px`,
                      transition: isPlaying ? "height 0.1s ease" : "height 0.3s ease"
                    }}
                  />
                );
              })}
            </div>

            <div className="w-full">
              <div 
                className="h-[4px] w-full bg-[#e5e7eb] rounded-full relative cursor-pointer mb-3"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  setProgress((x / rect.width) * 100);
                }}
              >
                <div className="absolute top-0 left-0 h-full bg-[#1e4e8c] rounded-full" style={{ width: `${progress}%` }} />
                <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#1e4e8c] rounded-full shadow-sm" style={{ left: `calc(${progress}% - 6px)` }} />
              </div>
              <div className="flex justify-between items-center">
                <button className="px-3 py-1 bg-[#f3f4f6] rounded-md text-[12px] font-bold text-[#1a1a1a]">
                  1x
                </button>
                <span className="text-[13px] font-medium text-[#6b7280]">
                  {Math.floor((progress / 100) * 155 / 60)}:
                  {Math.floor(((progress / 100) * 155) % 60).toString().padStart(2, '0')}
                  {' '}/ 2:35
                </span>
              </div>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-4">
            <h3 className="font-bold text-[16px] text-[#1a1a1a]">Key Highlights</h3>
            <ul className="flex flex-col gap-3">
              {highlights.map((highlight, idx) => (
                <li key={idx} className="flex gap-3 items-start text-[14px] text-[#1a1a1a]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e4e8c] shrink-0 mt-[7px]" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Transcript */}
          <div className="p-4 rounded-2xl border border-[#e5e7eb] bg-white shadow-sm flex flex-col gap-3">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setIsTranscriptExpanded(!isTranscriptExpanded)}
            >
              <h3 className="font-bold text-[16px] text-[#1a1a1a]">Transcript</h3>
              <ChevronDown className={cn("w-5 h-5 text-[#6b7280] transition-transform", isTranscriptExpanded ? "rotate-180" : "")} />
            </div>
            
            <div className={cn(
              "text-[14px] text-[#6b7280] leading-[22px] transition-all",
              !isTranscriptExpanded && "line-clamp-3"
            )}>
              {transcriptWords.map((word, i) => {
                const wordProgress = (i / transcriptWords.length) * 100;
                const isHighlighted = progress >= wordProgress;
                return (
                  <span 
                    key={i} 
                    className={cn(
                      "transition-colors duration-200", 
                      isHighlighted ? "text-[#1a1a1a] font-bold" : ""
                    )}
                  >
                    {word}{" "}
                  </span>
                )
              })}
            </div>
            
            {!isTranscriptExpanded && (
              <button 
                className="text-left text-[#1e4e8c] text-[14px] font-bold mt-1" 
                onClick={() => setIsTranscriptExpanded(true)}
              >
                Read more
              </button>
            )}
          </div>
        </motion.div>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[428px] bg-white border-t border-[#e5e7eb] p-4 z-50">
        <div className="flex flex-col gap-3">
          <button 
            className="w-full h-[52px] bg-[#1e4e8c] text-white font-bold text-[16px] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform"
            onClick={handleComplete}
          >
            Mark as Completed
          </button>
          <button 
            onClick={handleReplay}
            className="w-full h-[52px] bg-white border border-[#1e4e8c] text-[#1e4e8c] font-bold text-[16px] rounded-xl flex items-center justify-center active:scale-[0.98] transition-transform"
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
