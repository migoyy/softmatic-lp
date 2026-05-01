import { MapPin, Phone, Mail } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 border-t border-ink-700 bg-ink-900 text-ink-200"
    >
      <div className="h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />

      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo size={44} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-300">
              Empowering your business with smart IT solutions. Your success,
              our commitment.
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-brand-400" />
                <span className="text-ink-200">
                  P2., Bancasi, Butuan City, Philippines
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 flex-shrink-0 text-brand-400" />
                <div className="flex flex-col text-ink-200">
                  <a href="tel:+63858151448" className="hover:text-white">
                    (085) 815-1448
                  </a>
                  <a href="tel:+639562567915" className="hover:text-white">
                    0956 256 7915
                  </a>
                  <a href="tel:+639302443763" className="hover:text-white">
                    0930 244 3763
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-brand-400" />
                <a
                  href="mailto:softmatic.itsolution@gmail.com"
                  className="text-ink-200 hover:text-white"
                >
                  softmatic.itsolution@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <FooterColumn
            title="Services"
            links={[
              "System Development",
              "Web & Mobile",
              "Network & IT",
              "Sales & Support",
              "Consultation",
            ]}
          />
          <FooterColumn
            title="Company"
            links={["About", "Case studies", "Careers", "Press", "Contact"]}
          />
          <FooterColumn
            title="Resources"
            links={["Blog", "Documentation", "Privacy", "Terms", "Sitemap"]}
          />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-300 sm:flex-row sm:items-center">
          <p>
            © {year} SoftMatic — Information System Solutions. All rights
            reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Built in Butuan City · PH
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-ink-300 transition-colors hover:text-white"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
