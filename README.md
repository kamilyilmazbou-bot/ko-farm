# Gold Bar Calculator

Vercel'e deploy edilebilen Next.js uygulaması.

## Çalıştırma

```bash
npm install
npm run dev
```

## Vercel'e yükleme

Bu klasörü GitHub deposuna yükleyip Vercel'de **Add New → Project** üzerinden depoyu içe aktar. Framework otomatik olarak Next.js algılanır; ek environment variable gerekmez.

Varsayılanlar: 400 Cash = 237,5 TL, 1 GB = 1100 TL. Ürünler: Genie = 149 Cash, Genie Hammer = 99 Cash.

Formül: `(400 Cash TL fiyatı / 1 GB TL fiyatı) × 100 × (ürün Cash / 400)`
