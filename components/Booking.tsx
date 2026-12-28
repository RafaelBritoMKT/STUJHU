import { jhullianoBarbaraPhoto } from '@/lib/newPhotos';
import { BookingLink, Lines, Photo } from './ui';
export default function Booking() {
    return <section id="contato" className="booking section" aria-labelledby="booking-title"><div className="booking-copy"><p className="eyebrow">Agende seu horário</p><h2 id="booking-title" data-reveal><Lines lines={['Sua cadeira', 'está esperando.']}/></h2><p>Barbearia com Jhulliano, estética e bem-estar com Barbara. Um só estúdio para você sair renovado por inteiro.</p><BookingLink>Agendar agora</BookingLink></div><div className="booking-art"><Photo src={jhullianoBarbaraPhoto} alt="Barbara em pé ao lado de Jhulliano sentado, com a mão no ombro dele, no estúdio StuJhu" className="booking-photo booking-photo-duo reveal-image" sizes="(max-width: 700px) 65vw, (max-width: 1099px) 28vw, (max-width: 1400px) 24vw, 340px"/><p className="booking-statement booking-statement-wait">Estamos te<br />esperando<br />no STUJHU.</p></div></section>;
}
