import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-carbon text-paper border-t border-[#1a1a1a]">
      <div className="container-wide py-16">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-mono text-sm font-medium tracking-widest uppercase text-paper">
                Hackverse
              </span>
            </Link>
            <p className="text-[#777] text-sm leading-relaxed max-w-xs">
              Engineering intelligent software for the modern world. Building
              AI-powered platforms that solve real problems.
            </p>
            <p className="text-[#555] text-xs mt-4 font-mono">
              Registered in Nigeria (CAC)
            </p>
          </div>

          {/* Products */}
          <div>
            <p className="font-mono text-xs text-[#555] tracking-widest uppercase mb-4">
              Products
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products/stella-ai"
                  className="text-sm text-[#777] hover:text-paper transition-colors"
                >
                  Stella AI
                </Link>
              </li>
              <li>
                <span className="text-sm text-[#444]">Automation Systems</span>
              </li>
              <li>
                <span className="text-sm text-[#444]">AI Infrastructure</span>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-mono text-xs text-[#555] tracking-widest uppercase mb-4">
              Company
            </p>
            <ul className="space-y-2">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#777] hover:text-paper transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#777] hover:text-paper transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs text-[#555] tracking-widest uppercase mb-4">
              Get in Touch
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@hackversesoftwaresolutions.com"
                  className="text-sm text-[#777] hover:text-paper transition-colors break-all"
                >
                  contact@hackversesoftwaresolutions.com
                </a>
              </li>
              <li>
                <a
                  href="https://frankoge.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#777] hover:text-paper transition-colors"
                >
                  frankoge.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs text-[#555] font-mono">
            &copy; {year} Hackverse Software Solutions. All rights reserved.
          </p>
          <p className="text-xs text-[#444] font-mono">
            Software as a Solution.
          </p>
        </div>
      </div>
    </footer>
  );
}
