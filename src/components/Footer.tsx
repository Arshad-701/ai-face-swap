"use client";

import { Shield, Lock, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              AI Face Swap
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Free online AI-powered video face swap tool. No signup required,
              no limits, completely free to use.
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-white font-semibold mb-3">Features</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-500/70" />
                No sign-up required
              </li>
              <li className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-emerald-500/70" />
                Files are not stored
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-emerald-500/70" />
                Works on all devices
              </li>
            </ul>
          </div>

          {/* Supported formats */}
          <div>
            <h4 className="text-white font-semibold mb-3">Supported Formats</h4>
            <div className="space-y-2 text-sm">
              <div>
                <p className="text-zinc-400 font-medium">Video</p>
                <p className="text-zinc-600">MP4, MOV, AVI, WebM</p>
              </div>
              <div>
                <p className="text-zinc-400 font-medium">Image</p>
                <p className="text-zinc-600">PNG, JPG, WEBP, GIF</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} AI Face Swap. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
