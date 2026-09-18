import Link from "next/link";
import Image from "next/image";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl tracking-[0.18em]">LHAG</p>
            <p className="mt-1 text-xs uppercase tracking-[0.28em] text-primary-foreground/70">
              Holdings LLC
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              {company.description}
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-primary-foreground/80">
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state} {company.address.zip}
              <br />
              <a href={`mailto:${company.email}`} className="mt-2 inline-block underline-offset-4 hover:underline">
                {company.email}
              </a>
            </address>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Shop
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.shop.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Company
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Help
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.customerCare.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
                Legal
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>

      <Separator className="bg-primary-foreground/15" />

      <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <p className="text-xs tracking-wide text-primary-foreground/65">{company.copyright}</p>
        <div className="flex items-center gap-2">
          {paymentMethods.map((method) => (
            <Image
              key={method.name}
              src={method.icon}
              alt={method.name}
              width={40}
              height={28}
              className="h-7 w-auto opacity-80 brightness-0 invert"
            />
          ))}
        </div>
      </Container>
    </footer>
  );
}
