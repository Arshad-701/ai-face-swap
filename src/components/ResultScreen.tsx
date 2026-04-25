"use client";

import { motion } from "framer-motion";
import { Download, RotateCcw, CheckCircle2, Video, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResultScreenProps {
  videoPreview: string | null;
  imagePreview: string | null;
  videoFile: File | null;
  onTryAgain: () => void;
}

export function ResultScreen({
  videoPreview,
  imagePreview,
  videoFile,
  onTryAgain,
}: ResultScreenProps) {
  const handleDownload = () => {
    if (videoPreview && videoFile) {
      const a = document.createElement("a");
      a.href = videoPreview;
      a.download = `face-swap-result-${Date.now()}.${videoFile.name.split(".").pop() || "mp4"}`;
      a.click();
    }
  };

  return (
    <section className="relative py-16 sm:py-24">
      <div className="absolute inset-0 bg-[#0f0f17]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f17] via-[#0f0f17] to-[#0a0a0f]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Success badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
          >
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Face Swap Completed Successfully
          </h2>
          <p className="text-zinc-400 text-lg">
            Your video has been processed. Preview the result below.
          </p>
        </motion.div>

        {/* Result display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-6 sm:p-8"
        >
          {/* Video result */}
          <div className="relative rounded-xl overflow-hidden bg-black/50 mb-6">
            <video
              src={videoPreview || undefined}
              controls
              className="w-full aspect-video"
              playsInline
            />
            <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/90 text-white text-xs font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              AI Enhanced
            </div>
          </div>

          {/* Info bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Face image thumbnail */}
              {imagePreview && (
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="relative">
                    <ImageIcon className="w-4 h-4 text-zinc-500 absolute -top-1 -left-1" />
                    <img
                      src={imagePreview}
                      alt="Source face"
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  </div>
                  <div className="text-sm">
                    <p className="text-zinc-400 font-medium">Source Face</p>
                    <p className="text-zinc-600 text-xs">Applied successfully</p>
                  </div>
                </div>
              )}

              {/* Video info */}
              {videoFile && (
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Video className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-sm">
                    <p className="text-zinc-400 font-medium truncate max-w-[200px]">
                      {videoFile.name}
                    </p>
                    <p className="text-zinc-600 text-xs">
                      {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={handleDownload}
            size="lg"
            className="h-13 px-8 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 w-full sm:w-auto cursor-pointer"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Result
          </Button>
          <Button
            onClick={onTryAgain}
            variant="outline"
            size="lg"
            className="h-13 px-8 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 w-full sm:w-auto cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
        </motion.div>

        {/* Trust reminder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-center"
        >
          <p className="text-xs text-zinc-600">
            Your files were processed locally and were not uploaded to any server.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
