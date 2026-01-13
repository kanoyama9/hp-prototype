'use client';

import { siteContent } from '@/data/siteContent';

export default function Footer() {
  return (
    <footer className="bg-primary-black border-t border-white/10 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6">
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-400">
            {siteContent.footer.links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="hover:text-neon-blue transition-colors duration-200"
              >
                {link.text}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm text-center">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
