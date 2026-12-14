// Parentheses are valid URL characters. Keep them literal: this Next.js version
// returns 404 for percent-encoded parentheses in public asset paths.
const asset = (folder: string, name: string) => `/assets/${folder}/${encodeURIComponent(name)}`;
export const assets = {
    logo: asset('logos', 'STYHU_logo_branca_transparente.svg'),
    logoColor: asset('logos', 'STYHU_logo_cor_transparente.svg'),
    favicon: asset('logos', 'STYHU_logo_circular_sem_borda_verde FAVICON.svg'),
    whatsapp: asset('logos', 'whatsapp.png'),
    hero: asset('fotos', 'Hero.png'),
    studio: asset('fotos', 'Manifesto.png'),
    professional: asset('fotos', 'Profissional.png'),
    experience: asset('fotos', 'Experiencia.png'),
    details: asset('fotos', 'Experiencia 2.png'),
    process: asset('fotos', 'Experiencia 3.png'),
    presence: asset('fotos', 'Experiencia 4.jpg'),
    story: asset('fotos', 'FOTO CLIENTE (1).jpg'),
    portrait: asset('fotos', 'Agende seu horario.png'),
    video: asset('video', 'PODCORTE.STUJHU.mp4'),
    videoPoster: asset('video', 'PodCorte-Poster.png'),
};
export const bookingUrl = 'https://genday.com.br/minha-agenda.php?token=92326c747387ba17';
export const whatsappUrl = 'https://wa.me/5562991746007?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20agendar%20um%20hor%C3%A1rio.';
export const podcorteWhatsappUrl = 'https://wa.me/5562991746007?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20reservar%20uma%20grava%C3%A7%C3%A3o%20no%20PodCorte.';
export const navigation = [['Início', '#inicio'], ['Experiência', '#experiencia'], ['Serviços', '#servicos'], ['Estética', '/estetica'], ['PodCorte', '/podcorte'], ['Histórias', '#historias'], ['Contato', '#contato']] as const;
