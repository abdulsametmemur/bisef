import ContactInfo from "@/components/iletisim/ContactInfo";
import ContactForm from "@/components/iletisim/ContactForm";

export default function IletisimPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-heading font-bold text-text mb-4">
            İletişim
          </h1>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Sorularınız için bizimle iletişime geçin
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
