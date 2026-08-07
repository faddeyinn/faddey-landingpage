import Image from "next/image";

export default function Footer() {
  return (
    <footer className="section-padding bg-foreground text-background/50">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <Image
              src="/faddey.svg"
              alt="Faddey"
              width={220}
              height={81}
              className="h-14 md:h-16 w-auto mb-4 brightness-0 invert opacity-70"
            />
            <p className="text-sm leading-relaxed">
              Room stays
              <br />
              Nazareth · Thoothukudi · Tamil Nadu
            </p>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase text-background/70 mb-4">
              Contact
            </h4>
            <a
              href="mailto:hello@faddey.in"
              className="text-sm hover:text-background transition-colors"
            >
              hello@faddey.in
            </a>
          </div>

          <div>
            <h4 className="text-sm tracking-widest uppercase text-background/70 mb-4">
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/datenschutz"
                  className="hover:text-background transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/impressum"
                  className="hover:text-background transition-colors"
                >
                  Terms & Imprint
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 text-xs text-background/30 text-center">
          <p>
            Faddey operates as a private room-stay accommodation in Nazareth,
            Thoothukudi district, Tamil Nadu.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} Faddey. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
