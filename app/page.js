'use client';

import { useMemo, useState } from 'react';

const products = [
  { name: 'Genie', cash: 149, image: '/genie.webp', description: '149 Cash' },
  { name: 'Genie Hammer', cash: 99, image: '/genie-hammer.webp', description: '99 Cash' },
];

function formatM(value) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function Home() {
  const [cashPrice, setCashPrice] = useState('237,5');
  const [gbPrice, setGbPrice] = useState('1100');

  const results = useMemo(() => {
    const cash = Number(cashPrice.replace(',', '.'));
    const gb = Number(gbPrice.replace(',', '.'));
    if (!(cash >= 0) || !(gb > 0)) return null;

    const fourHundredCashInM = (cash / gb) * 100;
    const genie20h = (149 / 400) * fourHundredCashInM;
    const hammer = (99 / 400) * fourHundredCashInM;
    const genie24h = genie20h * (24 / 20);
    const farm24h = genie24h + (2 * hammer);

    return { genie20h, genie24h, hammer, farm24h };
  }, [cashPrice, gbPrice]);

  return (
    <main className="page-shell">
      <div className="content-grid">
        <section className="calculator" aria-label="Gold Bar hesaplayıcı">
          <header className="header">
            <div className="eyebrow"><span className="eyebrow-dot" /> OYUN EKONOMİSİ</div>
            <h1>Gold Bar <span>Calculator</span></h1>
            <p>Cash fiyatını gir, ürünlerin Gold Bar değerini anında gör.</p>
          </header>

          <section className="inputs" aria-label="Fiyat bilgileri">
            <label className="field">
              <span className="field-label">400 Cash fiyatı</span>
              <span className="input-wrap">
                <input inputMode="decimal" value={cashPrice} onChange={(event) => setCashPrice(event.target.value)} aria-label="400 Cash fiyatı, TL" placeholder="237,5" />
                <span className="unit">TL</span>
              </span>
            </label>
            <label className="field">
              <span className="field-label">1 GB fiyatı</span>
              <span className="input-wrap">
                <input inputMode="decimal" value={gbPrice} onChange={(event) => setGbPrice(event.target.value)} aria-label="1 GB fiyatı, TL" placeholder="1100" />
                <span className="unit">TL</span>
              </span>
            </label>
          </section>

          <div className="results-heading">
            <div>
              <span className="section-kicker">ÜRÜN DEĞERLERİ</span>
              <h2>Gold Bar karşılığı</h2>
            </div>
            <span className="m-chip">M</span>
          </div>

          <section className="products" aria-live="polite">
            {results ? (
              <>
                <article className="product-card">
                  <div className="product-info">
                    <div className="icon-frame"><img src="/genie.webp" alt="Genie oyun simgesi" /></div>
                    <div><h3>Genie</h3><p>149 Cash · 20 saatlik paket</p></div>
                  </div>
                  <div className="value"><strong>{formatM(results.genie20h)}</strong><span>M</span></div>
                </article>
                <div className="duration-row">
                  <span>24 saatlik Genie</span>
                  <strong>{formatM(results.genie24h)} M</strong>
                </div>
                <article className="product-card">
                  <div className="product-info">
                    <div className="icon-frame"><img src="/genie-hammer.webp" alt="Genie Hammer oyun simgesi" /></div>
                    <div><h3>Genie Hammer</h3><p>99 Cash · 1 paket</p></div>
                  </div>
                  <div className="value"><strong>{formatM(results.hammer)}</strong><span>M</span></div>
                </article>
              </>
            ) : (
              <div className="error" role="alert">Geçerli bir Cash ve GB fiyatı gir. GB fiyatı sıfırdan büyük olmalı.</div>
            )}
          </section>

          <footer className="footer">
            <span>Ürün M değeri, girilen Cash ve GB fiyatlarından hesaplanır.</span>
            <span className="live"><i /> Canlı hesaplama</span>
          </footer>
        </section>

        <aside className="farm-panel" aria-label="24 saatlik farm masrafı">
          <header className="farm-header">
            <span className="section-kicker">FARM MALİYETİ</span>
            <h2>24 Saatlik Farm</h2>
            <p>Bir günlük farm için gereken toplam Gold Bar.</p>
          </header>
          {results ? (
            <>
              <div className="farm-line">
                <div><span>24 saatlik Genie</span><small>20 saatlik paketin 1,2 katı</small></div>
                <strong>{formatM(results.genie24h)} M</strong>
              </div>
              <div className="farm-line">
                <div><span>Genie Hammer x 2</span><small>1 paket = {formatM(results.hammer)} M</small></div>
                <strong>{formatM(results.hammer * 2)} M</strong>
              </div>
              <div className="farm-total">
                <span>TOPLAM 24 SAAT</span>
                <strong>{formatM(results.farm24h)} <small>M</small></strong>
              </div>
            </>
          ) : (
            <div className="error" role="alert">Toplam masraf için geçerli fiyatları gir.</div>
          )}
          <p className="farm-note">Toplam = 24 saatlik Genie + 2 Genie Hammer paketi</p>
        </aside>
      </div>
      <p className="bottom-note">Fiyatları değiştirdiğinde tüm ürün ve farm masrafları otomatik güncellenir.</p>
    </main>
  );
}
