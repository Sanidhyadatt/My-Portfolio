"use client";

import React from "react";
import { Coffee } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/20 text-center relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          Designed & Built by <span className="text-fg font-semibold">Sanidhya Datt</span>
        </p>

        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span>© {currentYear}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-border"></span>
          <span className="flex items-center gap-1">
            Powered by Cookies
           
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
