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
    return products.map((product) => ({
      ...product,
      m: (product.cash / 400) * fourHundredCashInM,
    }));
  }, [cashPrice, gbPrice]);

  return (
    <main className="page-shell">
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
              <input
                inputMode="decimal"
                value={cashPrice}
                onChange={(event) => setCashPrice(event.target.value)}
                aria-label="400 Cash fiyatı, TL"
                placeholder="237,5"
              />
              <span className="unit">TL</span>
            </span>
          </label>
          <label className="field">
            <span className="field-label">1 GB fiyatı</span>
            <span className="input-wrap">
              <input
                inputMode="decimal"
                value={gbPrice}
                onChange={(event) => setGbPrice(event.target.value)}
                aria-label="1 GB fiyatı, TL"
                placeholder="1100"
              />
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
          {results ? results.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-info">
                <div className="icon-frame">
                  <img src={product.image} alt={`${product.name} oyun simgesi`} />
                </div>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </div>
              <div className="value">
                <strong>{formatM(product.m)}</strong>
                <span>M</span>
              </div>
            </article>
          )) : (
            <div className="error" role="alert">Geçerli bir Cash ve GB fiyatı gir. GB fiyatı sıfırdan büyük olmalı.</div>
          )}
        </section>

        <footer className="footer">
          <span>Hesaplama: (Cash fiyatı ÷ GB fiyatı) × 100 × (ürün Cash ÷ 400)</span>
          <span className="live"><i /> Canlı hesaplama</span>
        </footer>
      </section>
      <p className="bottom-note">Değerler girdiğin fiyatlara göre otomatik güncellenir.</p>
    </main>
  );
}
