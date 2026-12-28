import { reviewGanimSignPhoto, reviewLauraInteriorPhoto, reviewLauraSignPhoto } from '@/lib/newPhotos';

type Review = {
  id: string;
  name: string;
  time: string;
  text: string;
  photos?: readonly { src: string; alt: string }[];
};

// Avaliações reais do Google, conferidas em 2026-12-28. Só 2 têm foto anexada.
const reviews: readonly Review[] = [
  {
    id: 'laura',
    name: 'Laura Vanuncio de Morais',
    time: '7 meses atrás',
    text: 'Studio de barbearia excelente! Atendimento impecável e muito cuidado com a limpeza. A cada cliente, o espaço é limpo, sem excesso de cabelos no chão ou bagunça. O banheiro é de fácil acesso, limpo e organizado. O ambiente é agradável, com um design conceitual e aconchegante. O serviço é feito com cuidado, atenção e conexão. Recomendo para adultos e crianças acompanhadas pelos responsáveis!',
    photos: [
      { src: reviewLauraInteriorPhoto, alt: 'Interior do StuJhu com cadeira verde, foto da avaliação de Laura no Google' },
      { src: reviewLauraSignPhoto, alt: 'Placa externa do StuJhu, foto da avaliação de Laura no Google' },
    ],
  },
  {
    id: 'ganim',
    name: 'GANIM',
    time: '7 meses atrás',
    text: 'Conheço o Jhu tem tempo, e esse novo passo para seu próprio Studio, era certeza de sucesso! Um lugar aconchegante , que te faz querer ficar lá apenas conversando! A receptividade dele juntamente com o da sua esposa, trazem uma experiência não apenas de uma barbearia e sim de uma experiência! Todo o sucesso para vocês!',
    photos: [
      { src: reviewGanimSignPhoto, alt: 'Placa externa do StuJhu, foto da avaliação de GANIM no Google' },
    ],
  },
  {
    id: 'galdino',
    name: 'galdino protazio',
    time: 'há 17 semanas',
    text: 'Jhulliano é um barbeiro excepcional, uma pessoa ímpar e um ambiente que Anápolis nunca viu. Definitivamente a melhor barbearia de Anápolis.',
  },
  {
    id: 'fagner',
    name: 'Fagner Gouveia',
    time: 'há 24 semanas',
    text: 'Experiência fantástica! Atendimento de alto nível, ambiente agradável e um corte impecável, feito com muito profissionalismo e atenção aos detalhes, faz da forma que pedimos. Sem dúvida, um dos melhores barbeiros da região. Recomendo!',
  },
  {
    id: 'gustavo',
    name: 'Gustavo Melo',
    time: 'há 28 semanas',
    text: 'Excelente profissional, ambiente massa e o corte de cabelo sempre fica no jeito. Recomendo demais. Sou cliente há mais de 4 anos.',
  },
];

export default function Stories() {
  return (
    <section id="historias" className="stories stories-reviews section light" aria-labelledby="stories-title">
      <div className="stories-top">
        <div className="stories-heading">
          <p className="eyebrow">Histórias reais</p>
          <h2 id="stories-title" data-reveal>
            <span className="line-mask"><span className="line-inner">Toda cadeira</span></span>
            <span className="line-mask"><span className="line-inner">tem uma história.</span></span>
          </h2>
          <p className="stories-intro">Corte, conversa e presença. Cada atendimento vira memória, e quem viveu conta aqui.</p>
        </div>
        <div className="story-image-block">
          <div className="google-reviews-panel" role="img" aria-label="Nota 5,0 de 5, em 93 avaliações de clientes no Google">
            <span className="google-reviews-mark" aria-hidden="true">G</span>
            <span className="google-reviews-value" aria-hidden="true">5,0</span>
            <span className="google-reviews-stars" aria-hidden="true">★★★★★</span>
            <p aria-hidden="true">93 avaliações<br />no Google</p>
            <span className="google-reviews-note" aria-hidden="true">Avaliações escritas por clientes</span>
          </div>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <article key={review.id} className={`review review-${index + 1}${review.photos ? ' review-with-photo' : ''}`}>
            {review.photos && (
              <div className={`review-photos${review.photos.length > 1 ? ' review-photos-duo' : ''}`}>
                {review.photos.map((photo) => (
                  <figure key={photo.alt} className="review-figure">
                    <div className="photo"><img src={photo.src} alt={photo.alt} loading="lazy" /></div>
                  </figure>
                ))}
              </div>
            )}
            <div className="review-body">
              <p className="review-stars" role="img" aria-label="Avaliação de 5 estrelas">★★★★★</p>
              <blockquote>{review.text}</blockquote>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.time} no Google</span>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
