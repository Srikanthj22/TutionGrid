import { Link } from 'react-router-dom';
import { Mail, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react';
import { LearnGridLogo } from '../ui/LearnGridLogo';
import { siteConfig } from '../../config/siteConfig';

const LINKS = [
  { label: 'Find Tuitions', to: '/tuitions' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const SOCIALS = [
  { label: 'Instagram', href: siteConfig.social.instagram, icon: Instagram },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, icon: Linkedin },
  { label: 'YouTube', href: siteConfig.social.youtube, icon: Youtube },
  { label: 'X', href: siteConfig.social.twitter, icon: Twitter },
].filter((s) => Boolean(s.href));

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0B0A] text-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <Link to="/" aria-label="LearnGrid Home" className="w-fit">
              <LearnGridLogo theme="dark" size="sm" />
            </Link>
            <p className="text-[13px] text-white/55">
              {siteConfig.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-white/75" aria-label="Footer navigation">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors hover:text-[#A3F730]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 text-[13px] text-white/65 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#A3F730]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            )}
            {SOCIALS.length > 0 && (
              <div className="flex items-center gap-1.5 pl-2 border-l border-white/12">
                {SOCIALS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/8 hover:text-[#A3F730]"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-white/8 pt-5 text-[12px] text-white/45">
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
