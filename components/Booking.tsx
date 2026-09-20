import { assets } from '@/lib/assets';
import { BookingLink, Lines, Photo } from './ui';
export default function Booking() {
    return <section id="agendamento" className="booking section" aria-labelledby="booking-title"><div className="booking-copy"><p className="eyebrow">Agende seu horário</p><h2 id="booking-title" data-reveal><Lines lines={['Sua cadeira', 'está esperando.']}/></h2><p>Corte, conversa e a melhor versão de você.</p><BookingLink>Agendar agora</BookingLink></div><div className="booking-art"><Photo src={assets.portrait} alt="Jhulliano sorrindo, sentado no studio com as mãos unidas" className="booking-photo reveal-image" sizes="(max-width: 700px) 65vw, (max-width: 1099px) 28vw, (max-width: 1400px) 24vw, 340px"/><p className="booking-statement">Aqui<br />começam<br />novas<br />histórias.</p></div></section>;
}
