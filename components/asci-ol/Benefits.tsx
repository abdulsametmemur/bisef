export default function Benefits() {
  const benefits = [
    {
      title: "Ek Gelir",
      description: "Mutfağınızdan ek gelir elde edin ve yeteneklerinizi değerlendirin.",
      icon: (
        <svg className="w-20 h-20 mx-auto" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="30" fill="#F26522" fillOpacity="0.1"/>
          <path d="M32 16V48M24 24L32 16L40 24M24 40L32 48L40 40" stroke="#F26522" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="32" cy="32" r="8" fill="#F26522" fillOpacity="0.2"/>
          <path d="M28 30L31 33L36 28" stroke="#F26522" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      title: "Esnek Çalışma",
      description: "Kendi programınıza göre çalışın, istediğiniz zaman sipariş alın.",
      icon: (
        <svg className="w-20 h-20 mx-auto" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="30" fill="#F26522" fillOpacity="0.08"/>
          <circle cx="32" cy="32" r="24" stroke="#F26522" strokeWidth="3"/>
          <circle cx="32" cy="32" r="2" fill="#2F5D3A"/>
          <line x1="32" y1="32" x2="32" y2="18" stroke="#2F5D3A" strokeWidth="3" strokeLinecap="round"/>
          <line x1="32" y1="32" x2="42" y2="32" stroke="#2F5D3A" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M20 20L16 16M48 16L44 20M44 44L48 48M20 44L16 48" stroke="#F26522" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      title: "Topluluk Desteği",
      description: "Mahallenizdeki müşterilerle doğrudan bağlantı kurun.",
      icon: (
        <svg className="w-20 h-20 mx-auto" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="30" fill="#F26522" fillOpacity="0.1"/>
          <circle cx="20" cy="24" r="6" fill="#2F5D3A"/>
          <circle cx="44" cy="24" r="6" fill="#2F5D3A"/>
          <circle cx="32" cy="40" r="6" fill="#F26522"/>
          <path d="M14 36C14 32 16 30 20 30M50 36C50 32 48 30 44 30M32 48C28 48 20 44 20 40M32 48C36 48 44 44 44 40" stroke="#2F5D3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M20 30C20 26 24 24 26 24M44 30C44 26 40 24 38 24" stroke="#F26522" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
            Aşçı Olmanın Avantajları
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 text-center border border-primary/10 border-t-4 ${
                index === 1 ? "border-t-primary" : "border-t-accent"
              }`}
            >
              <div className="mb-6 flex justify-center">{benefit.icon}</div>
              <h3 className="text-2xl font-heading font-semibold text-primary mb-4">
                {benefit.title}
              </h3>
              <p className="text-text/70 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
