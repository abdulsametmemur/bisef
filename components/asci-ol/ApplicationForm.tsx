"use client";

import { useState } from "react";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    expertise: "",
    experience: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Bu bir tanıtım sitesidir. Form verileri kaydedilmemektedir.
    alert("Bu bir tanıtım sitesidir. Gerçek başvuru için lütfen bizimle iletişime geçin.");
    setFormData({
      name: "",
      phone: "",
      city: "",
      expertise: "",
      experience: "",
      message: "",
    });
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl p-8 md:p-12 shadow-lg border-t-4 border-l-4 border-accent">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-8 text-center">
            Aşçı <span className="text-accent">Başvuru</span> Formu
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Ad Soyad */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                Ad Soyad *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                placeholder="Adınız ve soyadınız"
              />
            </div>

            {/* Telefon */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                Telefon *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                placeholder="05XX XXX XX XX"
              />
            </div>

            {/* Şehir */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-text mb-2">
                Şehir *
              </label>
              <input
                type="text"
                id="city"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                placeholder="Yaşadığınız şehir"
              />
            </div>

            {/* Uzmanlık Alanı */}
            <div>
              <label htmlFor="expertise" className="block text-sm font-medium text-text mb-2">
                Uzmanlık Alanı *
              </label>
              <select
                id="expertise"
                name="expertise"
                required
                value={formData.expertise}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
              >
                <option value="">Seçiniz</option>
                <option value="turkish">Türk Mutfağı</option>
                <option value="italian">İtalyan Mutfağı</option>
                <option value="asian">Asya Mutfağı</option>
                <option value="dessert">Tatlılar</option>
                <option value="vegan">Vegan/Vejetaryen</option>
                <option value="other">Diğer</option>
              </select>
            </div>

            {/* Deneyim */}
            <div>
              <label htmlFor="experience" className="block text-sm font-medium text-text mb-2">
                Deneyim *
              </label>
              <select
                id="experience"
                name="experience"
                required
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
              >
                <option value="">Seçiniz</option>
                <option value="beginner">Yeni Başlayan</option>
                <option value="intermediate">Orta Seviye (1-3 yıl)</option>
                <option value="advanced">İleri Seviye (3-5 yıl)</option>
                <option value="expert">Uzman (5+ yıl)</option>
              </select>
            </div>

            {/* Mesaj */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                Mesaj
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-primary/30 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none"
                placeholder="Kendiniz ve mutfağınız hakkında bilgi verin..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Başvuruyu Gönder
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
