"use client";

import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Cpu, Brain, Scan, Layers, Film, CheckCircle2, Clock, FileVideo } from "lucide-react";

interface ProgressOverlayProps {
  isActive: boolean;
  onComplete: () => void;
  videoFile: File | null;
}

const PROCESSING_STAGES = [
  { minProgress: 0, maxProgress: 15, text: "Uploading files to server...", icon: UploadIcon, subText: "Encrypting and transferring data" },
  { minProgress: 15, maxProgress: 30, text: "Analyzing face structure...", icon: BrainIcon, subText: "Detecting facial features and geometry" },
  { minProgress: 30, maxProgress: 50, text: "Mapping facial landmarks...", icon: ScanIcon, subText: "Creating 3D face model from source" },
  { minProgress: 50, maxProgress: 70, text: "Swapping faces frame by frame...", icon: LayersIcon, subText: "Applying AI transformation to each frame" },
  { minProgress: 70, maxProgress: 85, text: "Rendering final video...", icon: FilmIcon, subText: "Encoding and compositing output" },
  { minProgress: 85, maxProgress: 95, text: "Enhancing output quality...", icon: EnhanceIcon, subText: "Color correction and smooth blending" },
  { minProgress: 95, maxProgress: 100, text: "Finalizing output...", icon: FinalizeIcon, subText: "Preparing download" },
];

function UploadIcon() {
  return <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}><Cpu className="w-5 h-5 text-purple-400" /></motion.div>;
}
function BrainIcon() {
  return <motion.div animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}><Brain className="w-5 h-5 text-violet-400" /></motion.div>;
}
function ScanIcon() {
  return <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}><Scan className="w-5 h-5 text-blue-400" /></motion.div>;
}
function LayersIcon() {
  return <motion.div animate={{ rotateY: [0, 180, 360] }} transition={{ repeat: Infinity, duration: 2 }}><Layers className="w-5 h-5 text-teal-400" /></motion.div>;
}
function FilmIcon() {
  return <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1 }}><Film className="w-5 h-5 text-emerald-400" /></motion.div>;
}
function EnhanceIcon() {
  return <motion.div animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}><Film className="w-5 h-5 text-amber-400" /></motion.div>;
}
function FinalizeIcon() {
  return <motion.div animate={{ scale: [0.9, 1.1, 0.9] }} transition={{ repeat: Infinity, duration: 0.8 }}><CheckCircle2 className="w-5 h-5 text-emerald-400" /></motion.div>;
}

/**
 * Calculate total processing duration in ms based on video file size.
 * Small (<10MB): ~10 min  |  Medium (10-50MB): ~13 min
 * Large (50-200MB): ~16 min  |  Huge (>200MB): ~20 min
 */
function calculateTotalDuration(fileSizeBytes: number): number {
  const sizeMB = fileSizeBytes / (1024 * 1024);
  if (sizeMB <= 10) return 10 * 60 * 1000;        // 10 min
  if (sizeMB <= 50) return 13 * 60 * 1000;        // 13 min
  if (sizeMB <= 200) return 16 * 60 * 1000;       // 16 min
  return 20 * 60 * 1000;                           // 20 min
}

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ProgressOverlay({ isActive, onComplete, videoFile }: ProgressOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);

  const totalDuration = useMemo(() => {
    if (videoFile) {
      return calculateTotalDuration(videoFile.size);
    }
    return 12 * 60 * 1000; // default 12 min if no file
  }, [videoFile]);

  const estimatedTotal = useMemo(() => formatTime(totalDuration), [totalDuration]);

  const estimatedRemaining = useMemo(() => {
    if (progress <= 0) return formatTime(totalDuration);
    const rate = progress / (elapsed || 1);
    const remaining = (100 - progress) / rate;
    return formatTime(Math.max(0, remaining));
  }, [progress, elapsed, totalDuration]);

  const reset = useCallback(() => {
    setProgress(0);
    setCurrentStageIndex(0);
    setElapsed(0);
    startTimeRef.current = 0;
    accumulatedRef.current = 0;
  }, []);

  // Main progress loop
  useEffect(() => {
    if (!isActive) {
      reset();
      return;
    }

    startTimeRef.current = Date.now();
    accumulatedRef.current = 0;

    const TICK_INTERVAL = 1500; // tick every 1.5 seconds

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newElapsed = Date.now() - startTimeRef.current;
        accumulatedRef.current = newElapsed;

        // Target: map elapsed time linearly to 0-100%
        // With some randomness so it doesn't look perfectly linear
        const linearTarget = (newElapsed / totalDuration) * 100;
        const jitter = (Math.random() - 0.5) * 1.5; // +/- 0.75% jitter
        let target = linearTarget + jitter;

        // Slow points — simulate "hard" sections
        if (linearTarget > 44 && linearTarget < 52) {
          target = Math.min(target, 49.5 + Math.random() * 0.5); // hang around 45-50%
        }
        if (linearTarget > 68 && linearTarget < 74) {
          target = Math.min(target, 72 + Math.random() * 1); // hang around 68-73%
        }
        if (linearTarget > 88 && linearTarget < 94) {
          target = Math.min(target, 92 + Math.random() * 0.5); // hang around 88-93%
        }

        // Never exceed 99.9 until the very end
        if (linearTarget >= 99.5 && newElapsed < totalDuration * 0.98) {
          target = Math.min(target, 99.2);
        }

        const next = Math.min(Math.max(prev + 0.01, target), 99.9);
        // Once enough time has passed, allow completion
        if (newElapsed >= totalDuration * 0.98) {
          return Math.min(100, Math.max(prev, 100));
        }
        return next;
      });
    }, TICK_INTERVAL);

    return () => clearInterval(interval);
  }, [isActive, totalDuration, reset]);

  // Elapsed time counter
  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const newElapsed = startTimeRef.current ? now - startTimeRef.current : 0;
      setElapsed(newElapsed);
      accumulatedRef.current = newElapsed;
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive]);

  // Stage detection
  useEffect(() => {
    const stageIndex = PROCESSING_STAGES.findIndex(
      (stage) => progress >= stage.minProgress && progress < stage.maxProgress
    );
    if (stageIndex !== -1) {
      setCurrentStageIndex(stageIndex);
    }
    // Handle exactly 100%
    if (progress >= 100) {
      setCurrentStageIndex(PROCESSING_STAGES.length - 1);
    }
  }, [progress]);

  // Completion
  useEffect(() => {
    if (progress >= 100 && isActive) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [progress, isActive, onComplete]);

  const currentStage = PROCESSING_STAGES[currentStageIndex];

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-xl" />

          {/* Animated background particles */}
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-500/20 rounded-full"
                initial={{
                  x: `${Math.random() * 100}%`,
                  y: `${Math.random() * 100}%`,
                  scale: 0,
                }}
                animate={{
                  y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                  scale: [0, 1, 0],
                  opacity: [0, 0.4, 0],
                }}
                transition={{
                  duration: Math.random() * 6 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-full max-w-lg mx-4"
          >
            <div className="bg-[#111119] border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Top glow */}
              <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

              {/* Header: Spinner + Title */}
              <div className="flex flex-col items-center mb-5">
                <div className="relative mb-4">
                  <motion.div
                    className="w-16 h-16 rounded-full border-2 border-purple-500/20 border-t-purple-500"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
                  </div>
                </div>
                <h3 className="text-white font-semibold text-lg">Processing Your Video</h3>
              </div>

              {/* Video info pill */}
              {videoFile && (
                <div className="flex items-center justify-center gap-2 mb-5">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-zinc-400">
                    <FileVideo className="w-3.5 h-3.5 text-purple-400" />
                    <span>{videoFile.name}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{formatFileSize(videoFile.size)}</span>
                  </div>
                </div>
              )}

              {/* Progress percentage */}
              <div className="text-center mb-1">
                <motion.span
                  key={Math.floor(progress)}
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="text-5xl font-bold text-white tabular-nums"
                >
                  {progress < 100 ? progress.toFixed(1) : "100"}
                </motion.span>
                <span className="text-2xl text-zinc-500 font-medium ml-0.5">%</span>
              </div>

              {/* Stage text with sub-text */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStageIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-1 text-center mb-5"
                >
                  <div className="flex items-center justify-center gap-2 text-zinc-300">
                    {currentStage && <currentStage.icon />}
                    <span className="text-sm font-medium">{currentStage?.text}</span>
                  </div>
                  <span className="text-xs text-zinc-600">{currentStage?.subText}</span>
                </motion.div>
              </AnimatePresence>

              {/* Progress bar */}
              <div className="relative h-2.5 bg-white/[0.06] rounded-full overflow-hidden mb-4">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-purple-500 via-violet-500 to-teal-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 1.5, ease: "linear" }}
                />
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  style={{ width: "40%" }}
                />
              </div>

              {/* Time info */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="flex flex-col items-center px-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-1 text-zinc-600 mb-1">
                    <Clock className="w-3 h-3" />
                    <span className="text-[10px] uppercase tracking-wider">Elapsed</span>
                  </div>
                  <span className="text-sm font-semibold text-zinc-300 tabular-nums">
                    {formatTime(elapsed)}
                  </span>
                </div>
                <div className="flex flex-col items-center px-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-1 text-zinc-600 mb-1">
                    <Loader2 className="w-3 h-3" />
                    <span className="text-[10px] uppercase tracking-wider">Remaining</span>
                  </div>
                  <span className="text-sm font-semibold text-amber-400/80 tabular-nums">
                    {estimatedRemaining}
                  </span>
                </div>
                <div className="flex flex-col items-center px-2 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="flex items-center gap-1 text-zinc-600 mb-1">
                    <Film className="w-3 h-3" />
                    <span className="text-[10px] uppercase tracking-wider">Est. Total</span>
                  </div>
                  <span className="text-sm font-semibold text-zinc-300 tabular-nums">
                    {estimatedTotal}
                  </span>
                </div>
              </div>

              {/* Stage indicators */}
              <div className="flex justify-between px-1">
                {PROCESSING_STAGES.map((stage, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <motion.div
                      animate={{
                        scale: i === currentStageIndex ? 1.1 : 1,
                        backgroundColor:
                          i <= currentStageIndex
                            ? "rgba(168, 85, 247, 0.3)"
                            : "rgba(255,255,255,0.03)",
                        borderColor:
                          i <= currentStageIndex
                            ? "rgba(168, 85, 247, 0.5)"
                            : "rgba(255,255,255,0.06)",
                      }}
                      className="w-7 h-7 rounded-lg border flex items-center justify-center"
                    >
                      {i < currentStageIndex ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                      ) : i === currentStageIndex ? (
                        <stage.icon />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                      )}
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Warning text */}
              <div className="mt-4 text-center">
                <p className="text-[11px] text-zinc-600">
                  Please keep this tab open. Closing it will interrupt the process.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
