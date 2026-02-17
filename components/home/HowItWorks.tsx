export default function HowItWorks() {
  const steps = [
    {
      title: "Keşfet",
      description: "Mahallendeki mutfakları ve haftalık menüleri incele.",
      icon: (
        <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      title: "Abone Ol",
      description: "Günlük, haftalık veya aylık paketini seç, bütçeni koru.",
      icon: (
        <svg className="w-12 h-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Tadını Çıkar",
      description: "Sıcak ve taze yemeğin kapına gelsin.",
      icon: (
        <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Steam */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 3c0 1-.75 1.5-1.25 2S5.5 6.5 5.5 8" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2.5c0 1-.75 1.5-1.25 2S9.5 6 9.5 7.5" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 3c0 1-.75 1.5-1.25 2S13.5 6.5 13.5 8" />
          {/* Cloche */}
          <circle cx="12" cy="10" r="1" strokeWidth={2} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 14a7 7 0 0114 0" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 16h18" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16v1a3 3 0 003 3h4a3 3 0 003-3v-1" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 px-4 bg-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
            Nasıl Çalışır?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-background rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-primary/20"
            >
              <div className="mb-6 flex justify-center">{step.icon}</div>
              <h3 className="text-2xl font-heading font-semibold text-text mb-4 text-center">
                {step.title}
              </h3>
              <p className="text-text/70 leading-relaxed text-center">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
