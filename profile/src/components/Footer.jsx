import React from "react";
import { Instagram, Linkedin, Github, Download } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#0a0a23] via-[#0e0e2f] to-[#161638] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Developer Info */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold">Developed by Vijay Vardhan</h3>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6 text-white">
          <a
            href="https://instagram.com/i_am_vj_0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition-colors"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/masirapa-vijay-vardhan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="https://github.com/vijay3063"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>

          {/* Resume Button */}
          <a
            href="/Masirapa_Vijay_Vardhan_Resume.pdf" // Place your resume in the public/ folder
            download
            className="flex items-center gap-1 px-4 py-2 rounded-md border border-white/20 bg-white/10 hover:bg-white/20 text-sm transition"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
