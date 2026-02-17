import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary rounded-2xl p-12 md:p-16 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Mutfağınızı Kazanca Dönüştürün
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Bi'Şef ailesine katılın ve mahallenizdeki lezzetleri paylaşın
          </p>
          <Link
            href="/asci-ol"
            className="inline-block bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Hemen Başvur
          </Link>
        </div>
      </div>
    </section>
  );
}
