export default function MissionVision() {
  return (
    <section className="py-20 px-4 bg-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-background rounded-xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 border-t-4 border-l-4 border-primary">
            <div className="mb-6">
              <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-3xl font-heading font-bold text-text mb-6">
              Misyonumuz
            </h2>
            <p className="text-lg text-text/70 leading-relaxed">
              Mahalle mutfaklarının lezzetlerini daha fazla insana ulaştırmak ve ev yapımı yemeklerin değerini korumak için çalışıyoruz. Yerel şefleri destekleyerek mahallelerdeki lezzet kültürünü canlandırmak ve herkesin ev yapımı, özel yemeklere erişebilmesini sağlamak.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-background rounded-xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 border-t-4 border-l-4 border-accent">
            <div className="mb-6">
              <svg className="w-16 h-16 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-3xl font-heading font-bold text-accent mb-6">
              Vizyonumuz
            </h2>
            <p className="text-lg text-text/70 leading-relaxed">
              Türkiye'nin her şehrinde, her mahallesinde Bi'Şef ailesine katılan aşçılarımızla, geleneksel lezzetleri koruyarak yeni nesil yemek abonelik hizmeti sunmayı hedefliyoruz. Her şefin mutfağını bir işletmeye dönüştürebileceği, her mahallenin kendi lezzet haritasına sahip olabileceği bir platform yaratmak.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
