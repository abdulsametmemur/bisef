export default function ContactInfo() {
  const contactItems = [
    {
      title: "E-posta",
      content: "info@bisef.com",
      icon: "✉️",
    },
    {
      title: "Adres",
      content: "İstanbul, Türkiye",
      icon: "📍",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-heading font-bold text-text mb-8">
        İletişim Bilgileri
      </h2>
      <p className="text-lg text-text/70 mb-8 leading-relaxed">
        Sorularınız, önerileriniz veya destek talepleriniz için bizimle iletişime geçebilirsiniz.
        Size en kısa sürede dönüş yapacağız.
      </p>
      
      <div className="space-y-4">
        {contactItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-1">
                  {item.title}
                </h3>
                <p className="text-text/70">{item.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
