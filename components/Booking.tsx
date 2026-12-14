import { assets } from '@/lib/assets';
import { BookingLink, Lines, Photo } from './ui';
export default function Booking() {
    return <section id="contato" className="booking section" aria-labelledby="booking-title"><div className="booking-copy"><p className="eyebrow">Agende seu horário</p><h2 id="booking-title" data-reveal><Lines lines={['Sua cadeira', 'está esperando.']}/></h2><p>Corte com o Jhulliano, cuidado com a Barbara. Um só estúdio para você sair renovado por inteiro.</p><BookingLink>Agendar agora</BookingLink></div><div className="booking-art"><Photo src={assets.portrait} alt="Jhulliano sorrindo, sentado no studio com as mãos unidas" className="booking-photo reveal-image" sizes="(max-width: 700px) 65vw, (max-width: 1099px) 28vw, (max-width: 1400px) 24vw, 340px"/><p className="booking-statement booking-statement-wait">Estamos te<br />esperando<br />no estúdio.</p></div></section>;
}
