'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AdminState, emptyState, services } from '@/components/admin/types';
import { loadCloudState } from '@/lib/adminCloud';
import '../admin.css';

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const formatDate = (value?: string) => {
  if (!value) return 'Não definido';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
};
const ageFrom = (birthDate: string) => {
  if (!birthDate) return '';
  const birth = new Date(`${birthDate}T12:00:00`);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age -= 1;
  return age >= 0 ? `${age} anos` : '';
};

export default function FichaPage() {
  const loaded = useSyncExternalStore(() => () => undefined, () => true, () => false);
  const [state, setState] = useState<AdminState>(() => {
    if (typeof window === 'undefined') return emptyState;
    try {
      const accountId = sessionStorage.getItem('stujhu_admin_user_preview');
      const key = !accountId || accountId === 'barbara' || accountId === 'jhulliano' || accountId === 'Barbara Liecheski' || accountId === 'Jhulliano' ? 'stujhu_admin_preview_v1' : `stujhu_admin_preview_v1_${accountId}`;
      const saved = localStorage.getItem(key);
      return saved ? { ...emptyState, ...JSON.parse(saved) } : emptyState;
    } catch {
      return emptyState;
    }
  });
  const [cloudLoaded, setCloudLoaded] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const accountId = sessionStorage.getItem('stujhu_admin_user_preview');
    const dataset = !accountId || accountId === 'barbara' || accountId === 'jhulliano' || accountId === 'Barbara Liecheski' || accountId === 'Jhulliano' ? 'original' : accountId;
    loadCloudState<AdminState>(dataset).then((cloud) => {
      if (cancelled) return;
      if (cloud.ok && cloud.exists && cloud.data) setState({ ...emptyState, ...cloud.data });
      setCloudLoaded(true);
    });
    return () => { cancelled = true; };
  }, []);
  const clientId = typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('id') ?? '';
  const client = state.clients.find((item) => item.id === clientId);
  const accountId = typeof window === 'undefined' ? '' : sessionStorage.getItem('stujhu_admin_user_preview');
  const allServices = !accountId || accountId === 'barbara' || accountId === 'jhulliano' || accountId === 'Barbara Liecheski' || accountId === 'Jhulliano' ? [...services, ...(state.procedures ?? [])] : [...(state.procedures ?? [])];
  const serviceName = (id: string) => allServices.find((service) => service.id === id)?.shortName ?? id;

  if (!loaded || (!cloudLoaded && !client)) return <div className="adm-loading">Carregando ficha...</div>;
  if (!client) {
    return (
      <main className="adm-ficha-page">
        <section className="adm-panel">
          <h1>Ficha não encontrada</h1>
          <p className="adm-muted">Volte e abra a ficha novamente.</p>
          <Link className="adm-primary adm-ficha-back" href="/admin">Voltar</Link>
        </section>
      </main>
    );
  }

  const clientSessions = state.sessions.filter((session) => session.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date));
  const clientPackages = state.packages.filter((pack) => pack.clientId === client.id);
  const clientPayments = state.payments.filter((payment) => payment.clientId === client.id).sort((a, b) => b.dueDate.localeCompare(a.dueDate));
  const clientAppointments = state.appointments.filter((item) => item.clientId === client.id).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  return (
    <main className="adm-ficha-page">
      <header className="adm-ficha-head">
        <div>
          <p className="adm-eyebrow">StuJhu · Estética · Ficha clínica</p>
          <h1>{client.name}</h1>
          <p>{serviceName(client.serviceId)} · {client.phone}{client.email ? ` · ${client.email}` : ''}</p>
        </div>
        <div className="adm-actions">
          <button className="adm-secondary" onClick={() => window.print()}>Imprimir / PDF</button>
          <Link className="adm-primary" href="/admin">Voltar</Link>
        </div>
      </header>

      <section className="adm-panel">
        <h2>Dados e anamnese</h2>
        {client.initialPhoto && <img className="adm-client-photo" src={client.initialPhoto} alt={`Foto inicial de ${client.name}`} />}
        <div className="adm-detail-grid">
          <p><span>Nascimento</span>{client.birthDate ? `${formatDate(client.birthDate)}${ageFrom(client.birthDate) ? ` · ${ageFrom(client.birthDate)}` : ''}` : 'Não definido'}</p>
          <p><span>Retorno</span>{formatDate(client.returnDate)}{client.returnTime ? ` às ${client.returnTime}` : ''}</p>
          <p><span>Queixas e sintomas</span>{client.symptoms || 'Não informado'}</p>
          <p><span>Intensidade da dor</span>{client.painLevel || 'Não informado'}</p>
          <p><span>Avaliação complementar</span>{client.extra || 'Não informado'}</p>
          <p><span>Objetivo</span>{client.objective || 'Não informado'}</p>
          <p><span>Saúde, medicamentos e alergias</span>{client.health || 'Não informado'}</p>
          <p><span>Avaliação profissional e conduta</span>{client.assessment || 'Não informado'}</p>
          <p><span>Autorização para fotos</span>{client.photoConsent ? 'Sim' : 'Não'}</p>
          <p><span>Autorização para contato</span>{client.contactConsent ? 'Sim' : 'Não'}</p>
        </div>
      </section>

      <section className="adm-panel">
        <h2>Agendamentos e retornos</h2>
        {clientAppointments.map((item) => (
          <div className="adm-row" key={item.id}>
            <div><strong>{formatDate(item.date)} às {item.time} · {item.kind === 'retorno' ? 'Retorno' : 'Agendamento'}</strong><small>{serviceName(item.serviceId)} · {item.status === 'concluido' ? 'concluído' : item.status}</small></div>
          </div>
        ))}
        {!clientAppointments.length && <p className="adm-empty">Nenhum agendamento ou retorno.</p>}
      </section>

      <section className="adm-panel">
        <h2>Pacotes</h2>
        {clientPackages.map((pack) => (
          <div className="adm-row" key={pack.id}>
            <div><strong>{serviceName(pack.serviceId)} · {money(pack.price)}</strong><small>{pack.usedSessions}/{pack.totalSessions} sessões usadas · {Math.max(0, pack.totalSessions - pack.usedSessions)} restante(s)</small></div>
          </div>
        ))}
        {!clientPackages.length && <p className="adm-empty">Nenhum pacote vinculado.</p>}
      </section>

      <section className="adm-panel">
        <h2>Histórico de sessões</h2>
        {clientSessions.map((session) => (
          <article className="adm-session" key={session.id}>
            <strong>{formatDate(session.date)} · {serviceName(session.serviceId)}</strong>
            <p>{session.notes}</p>
            {session.nextReturn && <p>Retorno: {formatDate(session.nextReturn)}{session.nextReturnTime ? ` às ${session.nextReturnTime}` : ''}</p>}
            <div className="adm-session-photos">
              {session.beforePhoto && <figure><img src={session.beforePhoto} alt="Antes" /><figcaption>Antes</figcaption></figure>}
              {session.afterPhoto && <figure><img src={session.afterPhoto} alt="Depois" /><figcaption>Depois</figcaption></figure>}
            </div>
          </article>
        ))}
        {!clientSessions.length && <p className="adm-empty">Nenhuma sessão registrada.</p>}
      </section>

      <section className="adm-panel">
        <h2>Pagamentos</h2>
        {clientPayments.map((payment) => (
          <div className="adm-row" key={payment.id}>
            <div><strong>{money(payment.amount)} · {payment.status === 'pago' ? 'Pago' : 'Não pago'}</strong><small>{payment.description} · vencimento {formatDate(payment.dueDate)}{payment.paidDate ? ` · pago em ${formatDate(payment.paidDate)}` : ''}</small></div>
          </div>
        ))}
        {!clientPayments.length && <p className="adm-empty">Nenhum pagamento registrado.</p>}
      </section>
    </main>
  );
}
