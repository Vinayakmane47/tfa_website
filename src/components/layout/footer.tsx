import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--color-tfa-navy)] text-white/80">
      <div className="container-wide section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center font-bold text-white text-sm">
                TFA
              </div>
              <div>
                <div className="text-base font-bold text-white">TFA Legal</div>
                <div className="text-[10px] tracking-wider uppercase text-white/50">Law + Wellbeing</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Integrated legal and psychology support for individuals, families, and businesses across Victoria and Queensland.
            </p>
          </div>

          {/* For Individuals */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Personal &amp; Families</h3>
            <ul className="space-y-2.5">
              <li><Link href="/consumer/family-law" className="text-sm hover:text-white transition-colors">Family & Parenting</Link></li>
              <li><Link href="/consumer/family-violence" className="text-sm hover:text-white transition-colors">Family Violence</Link></li>
              <li><Link href="/consumer/criminal-law" className="text-sm hover:text-white transition-colors">Criminal Defence</Link></li>
              <li><Link href="/consumer/wills-estates" className="text-sm hover:text-white transition-colors">Wills & Estates</Link></li>
              <li><Link href="/model" className="text-sm hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* For Businesses */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">For Businesses</h3>
            <ul className="space-y-2.5">
              <li><Link href="/business/commercial-contracts" className="text-sm hover:text-white transition-colors">Commercial & Contracts</Link></li>
              <li><Link href="/business/employment" className="text-sm hover:text-white transition-colors">Employment & Workplace</Link></li>
              <li><Link href="/business/disputes" className="text-sm hover:text-white transition-colors">Disputes & Litigation</Link></li>
              <li><Link href="/business/compliance" className="text-sm hover:text-white transition-colors">Compliance & Risk</Link></li>
              <li><Link href="/ai" className="text-sm hover:text-white transition-colors">Legal Tech</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="text-sm">Level 12, 180 Collins St<br />Melbourne VIC 3000</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="text-sm">Level 8, 240 Queen St<br />Brisbane QLD 4000</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:+61391234567" className="text-sm hover:text-white transition-colors">(03) 9123 4567</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:hello@tfalegal.com.au" className="text-sm hover:text-white transition-colors">hello@tfalegal.com.au</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} TFA Legal Pty Ltd. All rights reserved. ABN 00 000 000 000.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-xs text-white/40 hover:text-white/70 transition-colors">Privacy Policy</Link>
              <Link href="/disclaimer" className="text-xs text-white/40 hover:text-white/70 transition-colors">Disclaimer</Link>
              <Link href="/terms" className="text-xs text-white/40 hover:text-white/70 transition-colors">Terms</Link>
            </div>
          </div>
          <p className="text-[11px] text-white/30 mt-4 max-w-3xl">
            Disclaimer: The information on this website is general in nature and does not constitute legal advice. You should obtain specific legal advice relevant to your circumstances before acting on any matter. TFA Legal is an incorporated legal practice. Liability limited by a scheme approved under Professional Standards Legislation.
          </p>
        </div>
      </div>
    </footer>
  );
}
