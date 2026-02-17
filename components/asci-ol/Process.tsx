export default function Process() {
  const steps = [
    {
      number: "1",
      title: "Başvuru Yap",
      description: "Aşağıdaki formu doldurarak başvurunuzu yapın.",
    },
    {
      number: "2",
      title: "Değerlendirme",
      description: "Ekibimiz başvurunuzu değerlendirir ve sizinle iletişime geçer.",
    },
    {
      number: "3",
      title: "Başla",
      description: "Onaylandıktan sonra profilinizi oluşturun ve sipariş almaya başlayın.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
            Başvuru Süreci
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Bi'Şef ailesine katılmak çok kolay
          </p>
          <div className="mt-8 flex justify-center">
            <div className="flex h-2 w-56 rounded-full overflow-hidden">
              <div className="bg-accent w-1/3" />
              <div className="bg-primary w-2/3" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
                <div
                  className={`w-16 h-16 ${
                    index === 1 ? "bg-primary" : "bg-accent"
                  } text-white rounded-full flex items-center justify-center text-2xl font-heading font-bold mb-6`}
                >
                  {step.number}
                </div>
                <h3
                  className={`text-2xl font-heading font-semibold ${
                    index === 1 ? "text-primary" : "text-accent"
                  } mb-4`}
                >
                  {step.title}
                </h3>
                <p className="text-text/70 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-accent text-2xl">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
