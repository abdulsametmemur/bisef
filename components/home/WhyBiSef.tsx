export default function WhyBiSef() {
  const features = [
    {
      title: "Yerel Lezzetler",
      description: "Mahallenizdeki en iyi şeflerin ev yapımı yemeklerini keşfedin.",
    },
    {
      title: "Güvenli Platform",
      description: "Tüm şeflerimiz doğrulanmış ve güvenilir profillere sahiptir.",
    },
    {
      title: "Kolay Sipariş",
      description: "Birkaç tıkla sipariş verin, kapınıza kadar gelsin.",
    },
    {
      title: "Destekleyici Topluluk",
      description: "Yerel ekonomiyi destekleyin, mahallenizi güçlendirin.",
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Neden Bi'Şef?
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Mahallenizdeki lezzetleri keşfetmenin en iyi yolu
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-2xl font-heading font-semibold text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
