import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-primary/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Description */}
          <div>
            <h3 className="text-2xl font-heading font-bold text-text mb-4">Bi'Şef</h3>
            <p className="text-text/70 leading-relaxed">
              Mahallendeki lezzet, anne eli değmişçesine.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-text mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/asci-ol" className="text-text/70 hover:text-primary transition-colors">
                  Aşçı Ol
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="text-text/70 hover:text-primary transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="text-text/70 hover:text-primary transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-lg font-semibold text-text mb-4">Hakkında</h4>
            <p className="text-text/70 leading-relaxed text-sm">
              Bi'Şef, evinizdeki mutfakları dijital restorantlara dönüştüren sosyal bir girişim modelidir.
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold text-text mb-4">Bizi Takip Edin</h4>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-green-50 hover:bg-green-100 rounded-lg flex items-center justify-center transition-colors cursor-pointer border border-primary/20">
                <span className="text-sm text-primary">FB</span>
              </div>
              <div className="w-10 h-10 bg-orange-50 hover:bg-orange-100 rounded-lg flex items-center justify-center transition-colors cursor-pointer border border-accent/20">
                <span className="text-sm text-accent">IG</span>
              </div>
              <div className="w-10 h-10 bg-green-50 hover:bg-green-100 rounded-lg flex items-center justify-center transition-colors cursor-pointer border border-primary/20">
                <span className="text-sm text-primary">TW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary/20 mt-12 pt-8 text-center text-text/60">
          <p>© 2026 Bi'Şef. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
