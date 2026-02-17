import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-20 px-4 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4 leading-tight">
              <span className="text-text">Türkiye'nin</span>
              <br />
              <span className="text-text">Yemek Devrimi</span>
              <br />
              <span className="text-text">
                <span className="text-accent">Bi'</span>
                <span className="text-primary">Şef</span> Nedir?
              </span>
            </h1>
            <p className="text-lg md:text-xl text-text/70 mb-8 leading-relaxed">
              Evinizdeki mutfakları dijital restorantlara dönüştüren sosyal bir girişim modelidir.
            </p>
            <div className="mt-10 flex justify-center">
              <Link
                href="/asci-ol"
                className="inline-block bg-background border-2 border-primary text-text px-8 py-4 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Hemen Başla
              </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
