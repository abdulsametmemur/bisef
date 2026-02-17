export default function Values() {
  const values = [
    {
      title: "Tazelik",
      description: "Her gün taze hazırlanan yemekler",
    },
    {
      title: "Güven",
      description: "Doğal ve sağlıklı malzemeler",
    },
    {
      title: "Topluluk",
      description: "Mahalle kültürünü desteklemek",
    },
    {
      title: "Kalite",
      description: "Her öğünde en yüksek standartlar",
    },
  ];

  return (
    <section className="py-20 px-4 bg-green-50">
      <div className="max-w-7xl mx-auto">
        {/* Card container - cream background */}
        <div className="bg-background rounded-xl p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-300 border-t-4 border-l-4 border-primary">
          {/* Heading with heart icon */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-text">
                Değerlerimiz
              </h2>
            </div>
            
            {/* Colored horizontal line */}
            <div className="flex h-2 rounded-full overflow-hidden">
              <div className="bg-accent w-1/3"></div>
              <div className="bg-primary w-2/3"></div>
            </div>
          </div>

          {/* Values list - line by line */}
          <div className="space-y-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 bg-background rounded-lg p-4"
              >
                {/* Red circular icon */}
                <div className="flex-shrink-0 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                
                {/* Title and description */}
                <div className="flex-1">
                  <span className="font-bold text-text text-lg">
                    {value.title}:
                  </span>
                  <span className="text-text/70 text-lg ml-2">
                    {value.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
