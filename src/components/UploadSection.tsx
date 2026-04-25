"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Video,
  ImageIcon,
  X,
  FileVideo,
  FileImage,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadSectionProps {
  videoFile: File | null;
  imageFile: File | null;
  videoPreview: string | null;
  imagePreview: string | null;
  onVideoChange: (file: File | null, preview: string | null) => void;
  onImageChange: (file: File | null, preview: string | null) => void;
  onSwap: () => void;
}

export function UploadSection({
  videoFile,
  imageFile,
  videoPreview,
  imagePreview,
  onVideoChange,
  onImageChange,
  onSwap,
}: UploadSectionProps) {
  const [videoDragOver, setVideoDragOver] = useState(false);
  const [imageDragOver, setImageDragOver] = useState(false);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleVideoDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setVideoDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("video/")) {
        const url = URL.createObjectURL(file);
        onVideoChange(file, url);
      }
    },
    [onVideoChange]
  );

  const handleImageDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setImageDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        onImageChange(file, url);
      }
    },
    [onImageChange]
  );

  const handleVideoSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        onVideoChange(file, url);
      }
    },
    [onVideoChange]
  );

  const handleImageSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        onImageChange(file, url);
      }
    },
    [onImageChange]
  );

  const removeVideo = useCallback(() => {
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    onVideoChange(null, null);
    if (videoInputRef.current) videoInputRef.current.value = "";
  }, [videoPreview, onVideoChange]);

  const removeImage = useCallback(() => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    onImageChange(null, null);
    if (imageInputRef.current) imageInputRef.current.value = "";
  }, [imagePreview, onImageChange]);

  const canSwap = videoFile && imageFile;

  return (
    <section id="upload" className="relative py-16 sm:py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0f0f17]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f17] to-[#0f0f17]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Upload Your Files
          </h2>
          <p className="text-zinc-400 text-lg">
            Select a target video and a face image to begin the swap process
          </p>
        </motion.div>

        {/* Upload boxes */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {/* Video Upload */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-6 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <Video className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Target Video</h3>
                  <p className="text-zinc-500 text-sm">
                    MP4, MOV, AVI supported
                  </p>
                </div>
              </div>

              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoSelect}
                className="hidden"
              />

              <AnimatePresence mode="wait">
                {videoPreview ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative group"
                  >
                    <video
                      src={videoPreview}
                      className="w-full aspect-video rounded-xl object-cover bg-black/50"
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={removeVideo}
                        className="rounded-full cursor-pointer"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                      <FileVideo className="w-4 h-4" />
                      <span className="truncate">{videoFile?.name}</span>
                      <span className="ml-auto text-zinc-600">
                        {videoFile
                          ? `${(videoFile.size / (1024 * 1024)).toFixed(1)} MB`
                          : ""}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="dropzone"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`relative border-2 border-dashed rounded-xl aspect-video flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                      videoDragOver
                        ? "border-purple-500 bg-purple-500/10"
                        : "border-white/10 hover:border-purple-500/50 hover:bg-white/[0.02]"
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setVideoDragOver(true);
                    }}
                    onDragLeave={() => setVideoDragOver(false)}
                    onDrop={handleVideoDrop}
                    onClick={() => videoInputRef.current?.click()}
                  >
                    <Upload className="w-10 h-10 text-zinc-600 mb-3" />
                    <p className="text-zinc-400 text-sm font-medium">
                      Drag & drop video here
                    </p>
                    <p className="text-zinc-600 text-xs mt-1">or click to browse</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Image Upload */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-6 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Face Image</h3>
                  <p className="text-zinc-500 text-sm">
                    PNG, JPG, WEBP supported
                  </p>
                </div>
              </div>

              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />

              <AnimatePresence mode="wait">
                {imagePreview ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative group"
                  >
                    <img
                      src={imagePreview}
                      alt="Face preview"
                      className="w-full aspect-video rounded-xl object-cover bg-black/50"
                    />
                    <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={removeImage}
                        className="rounded-full cursor-pointer"
                      >
                        <X className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-zinc-400">
                      <FileImage className="w-4 h-4" />
                      <span className="truncate">{imageFile?.name}</span>
                      <span className="ml-auto text-zinc-600">
                        {imageFile
                          ? `${(imageFile.size / 1024).toFixed(0)} KB`
                          : ""}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="dropzone"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`relative border-2 border-dashed rounded-xl aspect-video flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                      imageDragOver
                        ? "border-teal-500 bg-teal-500/10"
                        : "border-white/10 hover:border-teal-500/50 hover:bg-white/[0.02]"
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setImageDragOver(true);
                    }}
                    onDragLeave={() => setImageDragOver(false)}
                    onDrop={handleImageDrop}
                    onClick={() => imageInputRef.current?.click()}
                  >
                    <Upload className="w-10 h-10 text-zinc-600 mb-3" />
                    <p className="text-zinc-400 text-sm font-medium">
                      Drag & drop face image here
                    </p>
                    <p className="text-zinc-600 text-xs mt-1">or click to browse</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Swap Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button
            onClick={onSwap}
            disabled={!canSwap}
            size="lg"
            className={`h-14 px-10 text-base font-semibold rounded-xl transition-all duration-300 cursor-pointer ${
              canSwap
                ? "bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
                : "bg-white/5 text-zinc-600 border border-white/10"
            }`}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Swap Face Now
          </Button>
          {!canSwap && (
            <p className="mt-3 text-sm text-zinc-600">
              Please upload both a video and a face image to continue
            </p>
          )}
        </motion.div>

        {/* Trust section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: "🔒", text: "Encrypted Processing" },
            { icon: "🚫", text: "No Data Stored" },
            { icon: "⚡", text: "Instant Results" },
            { icon: "♾️", text: "Unlimited Usage" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-zinc-500"
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
