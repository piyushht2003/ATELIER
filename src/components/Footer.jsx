import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171715] text-[#F4F1EA] border-t border-[#2E2D29]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-14 pt-20 pb-12">
        <StaggerContainer
          stagger={0.09}
          className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-[#2E2D29]"
        >
          <StaggerItem className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-block font-editorial text-3xl tracking-[0.22em] font-medium uppercase transition-opacity hover:opacity-75"
            >
              ATELIER
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A9A59C]">
              A contemporary architecture and interior design studio shaping calm residential,
              cultural, commercial, and hospitality spaces anchored in natural material and light.
            </p>
          </StaggerItem>

          <StaggerItem className="md:col-span-2 space-y-4">
            <p className="eyebrow text-[#A9A59C]">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Projects', to: '/projects' },
                { label: 'Studio', to: '/studio' },
                { label: 'Services', to: '/services' },
                { label: 'Journal', to: '/journal' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block text-[#F4F1EA]/80 transition-all duration-300 hover:text-[#A18C73] hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-2 space-y-4">
            <p className="eyebrow text-[#A9A59C]">Connect</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'Pinterest', href: 'https://pinterest.com' },
                { label: 'LinkedIn', href: 'https://linkedin.com' },
                { label: 'ArchDaily', href: 'https://archdaily.com' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[#F4F1EA]/80 transition-colors duration-300 hover:text-[#A18C73]"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem className="md:col-span-3 space-y-4">
            <p className="eyebrow text-[#A9A59C]">Correspondence</p>
            <a
              href="mailto:studio@atelier-architecture.example"
              className="block text-sm text-[#F4F1EA]/90 hover:text-[#A18C73] transition-colors break-all"
            >
              studio@atelier-architecture.example
            </a>
            <p className="text-xs leading-relaxed text-[#A9A59C]">
              Seefeldstrasse 118, Zurich
              <br />
              Fictional studio identity for portfolio presentation.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#A9A59C]">
            © {new Date().getFullYear()} ATELIER Architecture Studio. Conceptual Portfolio.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#F4F1EA]/75 hover:text-[#F4F1EA] transition-colors cursor-pointer self-start sm:self-auto"
          >
            Back to Top
            <span className="flex h-7 w-7 items-center justify-center border border-[#2E2D29] transition-colors duration-300 group-hover:border-[#A18C73]">
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
