# Bi'Şef

Mahallenin yeni nesil şef platformu. Next.js 14 ile geliştirilmiş modern ve premium bir **tanıtım sitesi**.

## ⚠️ Önemli Not

Bu proje **sadece tanıtım amaçlı** bir web sitesidir:
- ❌ Backend yok
- ❌ Kayıt ol / Giriş sistemi yok
- ❌ Ödeme sistemi yok
- ❌ Sipariş alma yok
- ❌ Form verileri kaydedilmiyor

Site tamamen **statik** (frontend only) bir landing page'dir.

## Özellikler

- ⚡ Next.js 14 App Router
- 🎨 TypeScript
- 💅 Tailwind CSS
- 📱 Tam responsive tasarım
- 🎯 Modern ve premium UI/UX
- 🚀 Production-ready static site

## Kurulum

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Production build
npm run build
npm start
```

## Proje Yapısı

```
bi-sef/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Ana sayfa
│   ├── hakkimizda/        # Hakkımızda sayfası
│   ├── asci-ol/           # Aşçı Ol sayfası
│   └── iletisim/          # İletişim sayfası
├── components/             # React bileşenleri
│   ├── layout/           # Navbar, Footer
│   ├── home/             # Ana sayfa bileşenleri
│   ├── hakkimizda/       # Hakkımızda bileşenleri
│   ├── asci-ol/          # Aşçı Ol bileşenleri
│   └── iletisim/         # İletişim bileşenleri
└── public/                # Statik dosyalar
```

## Renkler

- Primary: `#2F5D3A` (Ana koyu yeşil)
- Accent: `#F26522` (Turuncu)
- Background: `#F5F1EB` (Krem)
- Light Green: `#DCEFE3` (Açık yeşil - kart arka planları)
- Text: `#1E1E1E`
- Card: `#FFFFFF`

## Tipografi

- Başlıklar: Playfair Display
- Gövde: Inter

## Lisans

Bu proje özel bir projedir.
