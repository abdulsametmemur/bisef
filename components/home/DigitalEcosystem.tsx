export default function DigitalEcosystem() {
  const features = [
    "Yapay Zeka Destekli Menü Optimizasyonu",
    "Blockchain Tabanlı Tedarik Zinciri Takibi",
    "Gerçek Zamanlı Hijyen Puanlama Sistemi",
  ];

  return (
    <section className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8">
            Dijital Ekosistem
          </h2>
        </div>

        <div className="space-y-6 max-w-3xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-background rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-white text-lg md:text-xl">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
