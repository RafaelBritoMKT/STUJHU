import type { ReactNode } from 'react';

const services: { name: string; drawing: ReactNode }[] = [
  {
    name: 'Corte',
    drawing: <><circle cx="16" cy="43" r="6" /><circle cx="34" cy="43" r="6" /><path d="m20 38 23-27M30 38 12 12m12 18 4-5" /><circle cx="25" cy="29" r="1.3" /></>,
  },
  {
    name: 'Barba',
    drawing: <><path d="M14 18v12c0 13 10 19 16 22 6-3 16-9 16-22V18M14 28l7 6 9-3 9 3 7-6M21 34v6m9-9v13m9-10v6M24 21c2 2 4 3 6 3s4-1 6-3" /><path d="M18 14c3-3 7-4 12-4s9 1 12 4" /></>,
  },
  {
    name: 'Sobrancelhas',
    drawing: <><path d="M9 25c12-9 24-9 39-2-13-3-25-2-36 4M14 36c8-5 18-5 26 0M24 34a4 4 0 0 0 8 0M47 34l-6 16m10-14-10 14" /></>,
  },
  {
    name: 'Penteado',
    drawing: <><path d="M12 31c-1-10 7-19 19-19 10 0 17 6 17 15M17 29c2-8 8-12 18-11M22 29c4-4 9-6 16-5M13 40h34v8H13zM18 40v8m5-8v8m5-8v8m5-8v8m5-8v8m5-8v8" /></>,
  },
  {
    name: 'Tratamentos',
    drawing: <><path d="M24 12h12m-10 0v8l-7 9v20h22V29l-7-9v-8M19 33h22M30 24s-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9Z" /><path d="M46 14v8m-4-4h8M9 29v6m-3-3h6" /></>,
  },
  {
    name: 'Liberação Miofascial',
    drawing: <><path d="M22 9c5-3 11-3 16 0 4 13 5 27 3 43M22 9c-4 13-5 27-3 43M30 15v31M26 21h8M26 30h8M26 39h8" /><path d="M5 24c4-3 8-3 12 0M3 35c5-4 10-4 15 0M43 24c4-3 8-3 12 0M42 35c5-4 10-4 15 0" /></>,
  },
  {
    name: 'Ventosaterapia',
    drawing: <><path d="M19 43c0-13 4-21 11-21s11 8 11 21M15 43h30M30 22v-7M23 15h14M25 34c3-3 7-3 10 0" /><path d="M7 51c8-4 15-4 23 0s15 4 23 0" /></>,
  },
  {
    name: 'Massoterapia',
    drawing: <><path d="M12 42c9-7 27-7 36 0M16 50c8-5 20-5 28 0" /><path d="M18 34c-3-8 1-16 9-20M42 34c3-8-1-16-9-20M24 28c1-6 4-10 6-12 2 2 5 6 6 12M18 34c4 3 8 4 12 4s8-1 12-4" /></>,
  },
  {
    name: 'Shiatsu',
    drawing: <><path d="M10 43c8-8 32-8 40 0M14 51c7-5 25-5 32 0" /><circle cx="20" cy="30" r="3" /><circle cx="30" cy="24" r="3" /><circle cx="40" cy="30" r="3" /><path d="M20 18v6M30 12v6M40 18v6" /></>,
  },
  {
    name: 'Limpeza de pele',
    drawing: <><path d="M30 8c9 0 15 7 15 17 0 12-7 24-15 27C22 49 15 37 15 25c0-10 6-17 15-17Z" /><path d="M22 27c2-2 5-2 7 0m4 0c2-2 5-2 7 0M26 38c3 2 6 2 9 0M48 12v8m-4-4h8M10 42v6m-3-3h6" /></>,
  },
];

export default function Services() {
  return (
    <section id="servicos" className="services section light" aria-labelledby="services-title">
      <div className="services-heading">
        <p className="eyebrow">Nossos serviços</p>
        <h2 id="services-title" data-reveal>
          <span className="line-mask"><span className="line-inner">Cuidado</span></span>
          <span className="line-mask"><span className="line-inner">com propósito.</span></span>
        </h2>
        <p>Barbearia e estética no mesmo cuidado,<br />com técnica, estilo e personalidade.</p>
      </div>
      <ul className="service-list">
        {services.map(({ name, drawing }) => (
          <li key={name}>
            <svg className="service-illustration metal-icon" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              {drawing}
            </svg>
            <h3>{name}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
