"use client";

import { useState, useCallback, useRef } from "react";
import { Hero } from "@/components/Hero";
import { UploadSection } from "@/components/UploadSection";
import { ProgressOverlay } from "@/components/ProgressOverlay";
import { ResultScreen } from "@/components/ResultScreen";
import { Footer } from "@/components/Footer";
import Script from "next/script";

type AppStage = "landing" | "upload" | "processing" | "result";

export default function Home() {
  const [stage, setStage] = useState<AppStage>("landing");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const uploadRef = useRef<HTMLDivElement>(null);

  const scrollToUpload = useCallback(() => {
    setStage("upload");
    setTimeout(() => {
      uploadRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  const handleVideoChange = useCallback(
    (file: File | null, preview: string | null) => {
      if (videoPreview) URL.revokeObjectURL(videoPreview);
      setVideoFile(file);
      setVideoPreview(preview);
    },
    [videoPreview]
  );

  const handleImageChange = useCallback(
    (file: File | null, preview: string | null) => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setImageFile(file);
      setImagePreview(preview);
    },
    [imagePreview]
  );

  const handleStartProcessing = useCallback(() => {
    setStage("processing");
  }, []);

  const handleProcessingComplete = useCallback(() => {
    setStage("result");
  }, []);

  const handleTryAgain = useCallback(() => {
    setStage("upload");
    setVideoFile(null);
    setImageFile(null);
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setVideoPreview(null);
    setImagePreview(null);
    setTimeout(() => {
      uploadRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [videoPreview, imagePreview]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 12h.01M15 12h.01M10 16s1 1 2 1 2-1 2-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5" className="opacity-40" />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm sm:text-base">
              AI Face Swap
            </span>
          </div>
          <div className="flex items-center gap-3">
            {stage !== "processing" && (
              <button
                onClick={() => {
                  if (stage === "result") {
                    handleTryAgain();
                  } else {
                    scrollToUpload();
                  }
                }}
                className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                {stage === "result" ? "New Swap" : "Get Started"}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 pt-16">
        <Hero onGetStarted={scrollToUpload} />

        <div ref={uploadRef}>
         {stage !== "landing" && stage !== "processing" && (
  <>
    <UploadSection
      videoFile={videoFile}
      imageFile={imageFile}
      videoPreview={videoPreview}
      imagePreview={imagePreview}
      onVideoChange={handleVideoChange}
      onImageChange={handleImageChange}
      onSwap={handleStartProcessing}
    />

    {/* 🔥 Banner Ad */}
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <Script id="adsterra-config" strategy="afterInteractive">
        {`
          var atOptions = {
            key: '71b10e454ea4b8681fa4a06e5639ae61',
            format: 'iframe',
            height: 300,
            width: 160,
            params: {}
          };
        `}
      </Script>

      <Script
        src="https://www.highperformanceformat.com/71b10e454ea4b8681fa4a06e5639ae61/invoke.js"
        strategy="afterInteractive"
      />
    </div>
  </>
          )}
        </div>

        {stage === "result" && (
          <ResultScreen
            videoPreview={videoPreview}
            imagePreview={imagePreview}
            videoFile={videoFile}
            onTryAgain={handleTryAgain}
          />
        )}

        {stage === "result" && (
  <div style={{ marginTop: "20px", textAlign: "center" }}>
    <Script id="adsterra-result" strategy="afterInteractive">
      {`
        var atOptions = {
          key: '71b10e454ea4b8681fa4a06e5639ae61',
          format: 'iframe',
          height: 300,
          width: 160,
          params: {}
        };
      `}
    </Script>

    <Script
      src="https://www.highperformanceformat.com/71b10e454ea4b8681fa4a06e5639ae61/invoke.js"
      strategy="afterInteractive"
    />
  </div>
)}

        {/* How it works section - shown on landing */}
        {stage === "landing" && (
          <section className="relative py-20 sm:py-28">
            <div className="absolute inset-0 bg-[#0f0f17]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f17] to-[#0a0a0f]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  How It Works
                </h2>
                <p className="text-zinc-400 text-lg">
                  Three simple steps to swap faces in your videos
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-8">
                {[
                  {
                    step: "01",
                    title: "Upload Video",
                    desc: "Upload the target video where you want to replace the face",
                    color: "from-purple-500 to-violet-500",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    ),
                  },
                  {
                    step: "02",
                    title: "Upload Face",
                    desc: "Provide a clear image of the face you want to use",
                    color: "from-violet-500 to-blue-500",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    ),
                  },
                  {
                    step: "03",
                    title: "Get Result",
                    desc: "Our AI processes and renders the face-swapped video instantly",
                    color: "from-blue-500 to-teal-500",
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                      </svg>
                    ),
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="relative group"
                  >
                    <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 h-full">
                      <div
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} bg-opacity-10 mb-4`}
                        style={{ background: `linear-gradient(135deg, rgba(168,85,247,0.15), rgba(139,92,246,0.1))` }}
                      >
                        <div className="text-white/80">{item.icon}</div>
                      </div>
                      <div className="text-xs text-purple-400 font-mono mb-2">
                        STEP {item.step}
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section - landing */}
        {stage === "landing" && (
          <section className="relative py-20">
            <div className="absolute inset-0 bg-[#0a0a0f]" />
            <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
              <h2 className="text-3xl font-bold text-white text-center mb-12">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {[
                  {
                    q: "Is this face swap tool really free?",
                    a: "Yes, our AI face swap tool is completely free with no hidden charges, no sign-up requirements, and no usage limits.",
                  },
                  {
                    q: "Are my videos and images stored?",
                    a: "No. All processing happens locally in your browser. Your files are never uploaded to any server and are not stored anywhere.",
                  },
                  {
                    q: "What video formats are supported?",
                    a: "We support MP4, MOV, AVI, and WebM video formats. For best results, use MP4 files under 500MB.",
                  },
                  {
                    q: "How long does the face swap process take?",
                    a: "Processing time depends on your video file size. Small videos (under 10MB) take about 10 minutes, while larger files (200MB+) can take up to 20 minutes. Please keep the tab open during processing.",
                  },
                  {
                    q: "Do I need to create an account?",
                    a: "No sign-up or account creation is required. Simply upload your files and start swapping faces instantly.",
                  },
                ].map((faq, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5"
                  >
                    <h3 className="text-white font-medium text-sm mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Processing overlay */}
      <ProgressOverlay
        isActive={stage === "processing"}
        onComplete={handleProcessingComplete}
        videoFile={videoFile}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
