export default function WhyBuilt() {
  const reasons = [
    {
      title: "Yerel Ekonomiyi Desteklemek",
      description:
        "Mahallelerdeki şeflere yeni bir gelir kapısı açarak yerel ekonomiyi güçlendiriyoruz.",
    },
    {
      title: "Lezzet Kültürünü Yaşatmak",
      description:
        "Nesilden nesile aktarılan özel tarifleri ve lezzetleri dijital çağa taşıyoruz.",
    },
    {
      title: "Topluluk Bağlarını Güçlendirmek",
      description:
        "Mahalle sakinlerini yerel şeflerle buluşturarak topluluk bağlarını güçlendiriyoruz.",
    },
    {
      title: "Erişilebilir Lezzet",
      description:
        "Herkesin ev yapımı, özel yemeklere kolayca erişebilmesini sağlıyoruz.",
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
            Bi'Şef'i neden kurduk ve neyi amaçlıyoruz?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
                {reason.title}
              </h3>
              <p className="text-text/70 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
