import { memo } from 'react';
import {
  MapPin,
  MessageSquare,
  Phone,
  Instagram,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { businessConfig } from '../config/business';

export const Footer = memo(function Footer() {
  const currentYear = new Date().getFullYear();
  const hasWhatsApp = businessConfig.whatsappNumber.trim().length > 0;
  const whatsappDirectUrl = hasWhatsApp
    ? `https://wa.me/${businessConfig.whatsappNumber.replace(/\D/g, '')}`
    : '#free-trial';

  return (
    <>
      <footer id="contact" className="cv-auto bg-[#0A0A0A] border-t border-[#2C2C2C]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-14 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#2C2C2C]">
          {/* Brand & Contact */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-7 bg-[#C7F542]" aria-hidden="true" />
              <span className="font-headline text-[28px] leading-none font-bold uppercase text-[#F5F5F5]">
                {businessConfig.name}
              </span>
            </div>

            <p className="text-sm text-[#929292] text-pretty max-w-md">
              {businessConfig.tagline}. A dark industrial strength and conditioning facility in {businessConfig.city}.
            </p>

            <div className="flex flex-col gap-2 text-sm text-[#F5F5F5]">
              <p>
                <span className="text-[#929292]">Hours:</span> {businessConfig.openingHours}
              </p>
              <p>
                <span className="text-[#929292]">Address:</span> {businessConfig.address}
              </p>
              <p>
                <span className="text-[#929292]">Phone:</span>{' '}
                <a
                  href={`tel:${businessConfig.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#C7F542] transition-colors tabular-nums"
                >
                  {businessConfig.phone}
                </a>
              </p>
              <p>
                <span className="text-[#929292]">Email:</span>{' '}
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="hover:text-[#C7F542] transition-colors"
                >
                  {businessConfig.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappDirectUrl}
                target={hasWhatsApp ? '_blank' : undefined}
                rel={hasWhatsApp ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-5 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={`tel:${businessConfig.phone.replace(/\s+/g, '')}`}
                aria-label="Call IRON DISTRICT"
                className="inline-flex items-center gap-2 bg-[#151515] border border-[#2C2C2C] hover:border-[#C7F542] text-[#F5F5F5] hover:text-[#C7F542] px-4 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={businessConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 bg-[#151515] border border-[#2C2C2C] hover:border-[#C7F542] text-[#F5F5F5] hover:text-[#C7F542] rounded-[2px] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={businessConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex items-center justify-center w-10 h-10 bg-[#151515] border border-[#2C2C2C] hover:border-[#C7F542] text-[#F5F5F5] hover:text-[#C7F542] rounded-[2px] transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Navigation
            </h3>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              <a href="#home" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Home
              </a>
              <a
                href="#why-iron-district"
                className="text-sm text-[#929292] hover:text-[#F5F5F5]"
              >
                About
              </a>
              <a href="#programs" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Programs
              </a>
              <a href="#trainers" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Trainers
              </a>
              <a href="#membership" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Membership
              </a>
              <a href="#schedule" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Schedule
              </a>
              <a href="#free-trial" className="text-sm text-[#929292] hover:text-[#F5F5F5]">
                Book Free Trial
              </a>
            </nav>
          </div>

          {/* Location Map Card */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Location Map (Placeholder)
            </h3>
            <a
              href={businessConfig.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-52 md:h-56 bg-[#151515] border border-[#2C2C2C] hover:border-[#C7F542] rounded-[2px] relative overflow-hidden flex items-center justify-center industrial-grid-bg transition-colors"
            >
              <div className="flex flex-col items-center gap-2 text-center px-6">
                <MapPin className="w-8 h-8 text-[#C7F542]" aria-hidden="true" />
                <span className="text-base md:text-lg font-semibold text-[#F5F5F5]">
                  {businessConfig.name} — Dehradun
                </span>
                <span className="text-xs md:text-sm text-[#929292]">
                  Rajpur Road, Jakhan · Configurable Map Link
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C7F542] mt-1 group-hover:underline">
                  <span>Open Map Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-6 pb-20 md:pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="text-xs text-[#929292]">
            © {currentYear} {businessConfig.name}, Dehradun. All rights reserved.
          </span>
          <span className="text-xs text-[#929292]">
            Portfolio Concept Demonstration · Fictional Brand & Illustrative Specifications
          </span>
        </div>
      </footer>

      {/* Compact Non-Obstructive Floating WhatsApp Action */}
      <a
        href="#free-trial"
        aria-label="Go to Free Trial and WhatsApp Enquiry"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-3.5 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-wider border border-[#0A0A0A] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
      >
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
});

export default Footer;
