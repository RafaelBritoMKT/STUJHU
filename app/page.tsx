import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Manifesto from '@/components/Manifesto';
import Professional from '@/components/Professional';
import Services from '@/components/Services';
import Experience from '@/components/Experience';
import PodCorte from '@/components/PodCorte';
import Stories from '@/components/Stories';
import Estetica from '@/components/Estetica';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Motion from '@/components/Motion';

export default function Home() {
    return (
        <>
            <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
            <Preloader />
            <Header />
            <main id="conteudo" tabIndex={-1}>
                <Hero />
                <Manifesto />
                <Professional />
                <Services />
                <Experience />
                <PodCorte />
                <Stories />
                <Estetica />
                <Booking />
            </main>
            <Footer />
            <div id="contato" aria-hidden="true" />
            <WhatsAppButton />
            <CustomCursor />
            <Motion />
        </>
    );
}
