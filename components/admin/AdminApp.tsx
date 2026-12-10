'use client';

import Link from 'next/link';
import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { barbaraPhoto, jhullianoPhoto } from '@/lib/adminPhotos';
import {
  AdminState,
  Appointment,
  Client,
  ClientPackage,
  Payment,
  Service,
  ServiceId,
  Session,
  UserName,
  emptyState,
  services,
} from './types';

type View = 'dashboard' | 'agendamento' | 'acessos' | 'clientes' | 'pacotes' | 'pagamentos' | 'acompanhamento';

const storageKey = 'stujhu_admin_preview_v1';
const userKey = 'stujhu_admin_user_preview';
const accountsKey = 'stujhu_admin_accounts_preview_v1';
type AccessAccount = { id: string; name: string; role: string; photo: string; passwordHash: string; access: 'estetica' | 'barbearia'; original?: boolean };
const defaultAccounts = (): AccessAccount[] => [
  { id: 'barbara', name: 'Barbara Liecheski', role: 'Esteticista', photo: barbaraPhoto, passwordHash: '', access: 'estetica', original: true },
  { id: 'jhulliano', name: 'Jhulliano', role: 'Barbeiro', photo: jhullianoPhoto, passwordHash: '', access: 'barbearia', original: true },
];
async function passwordHash(accountId: string, password: string) {
  const data = new TextEncoder().encode(`${accountId}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
const addDays = (value: string, days: number) => {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
const daysBetween = (from: string, to: string) => Math.round((new Date(`${to}T12:00:00`).getTime() - new Date(`${from}T12:00:00`).getTime()) / 86400000);
const formatDate = (value?: string) => {
  if (!value) return 'Não definido';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
};
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const ageFrom = (birthDate: string) => {
  if (!birthDate) return '';
  const birth = new Date(`${birthDate}T12:00:00`);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age -= 1;
  return age >= 0 ? String(age) : '';
};
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

function generateSimulationState(procedures: Service[] = []): AdminState {
  let seed = 20261208;
  const random = () => {
    seed += 0x6D2B79F5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => Math.floor(random() * (max - min + 1)) + min;
  const pick = <T,>(items: T[]) => items[int(0, items.length - 1)];
  const firstNames = ['Ana', 'Beatriz', 'Camila', 'Daniela', 'Eduarda', 'Fernanda', 'Gabriela', 'Helena', 'Isabela', 'Juliana', 'Karina', 'Larissa', 'Mariana', 'Natália', 'Patrícia', 'Renata', 'Sabrina', 'Tatiane', 'Vanessa', 'Aline', 'Bruna', 'Carolina', 'Débora', 'Elisa', 'Fabiana', 'Giovana', 'Ingrid', 'Jéssica', 'Letícia', 'Michele', 'Priscila', 'Rafaela', 'Simone', 'Thais', 'Viviane', 'André', 'Bruno', 'Carlos', 'Diego', 'Felipe'];
  const lastNames = ['Almeida', 'Barbosa', 'Cardoso', 'Dias', 'Ferreira', 'Gomes', 'Lima', 'Martins', 'Nogueira', 'Oliveira', 'Pereira', 'Ribeiro', 'Rodrigues', 'Santos', 'Silva', 'Souza', 'Teixeira', 'Vieira', 'Araújo', 'Barros', 'Cavalcanti', 'Correia', 'Cunha', 'Duarte', 'Farias', 'Freitas', 'Macedo', 'Mendes', 'Monteiro', 'Moreira', 'Nascimento', 'Pinto', 'Queiroz', 'Rocha', 'Sales', 'Siqueira', 'Tavares', 'Vasconcelos', 'Xavier', 'Zanetti'];
  const objectives = ['Reduzir tensões e melhorar a postura.', 'Melhorar a textura e o viço da pele.', 'Controlar oleosidade e cravos.', 'Aliviar dores no pescoço e nas costas.', 'Cuidar da pele do rosto e das costas.', 'Relaxar e recuperar a mobilidade.'];
  const healthOptions = ['Sem doenças relatadas. Sem alergias conhecidas.', 'Usa protetor solar diariamente. Sem medicamentos contínuos.', 'Relata sensibilidade leve na pele.', 'Sem cirurgia recente. Nega alergias.', 'Usa medicação para pressão, relatada na ficha.', 'Pele sensível; evitar produtos muito agressivos.'];
  const sessionNotes = ['Sessão realizada com boa resposta e relaxamento muscular.', 'Cliente relatou melhora da tensão após o atendimento.', 'Procedimento concluído sem intercorrências.', 'Pele apresentou boa resposta ao protocolo.', 'Orientada hidratação e cuidados em casa.', 'Evolução positiva relatada pela cliente.', 'Atendimento focado nas regiões de maior tensão.', 'Cliente saiu satisfeita e sem desconforto.'];
  const clients: Client[] = [];
  const sessions: Session[] = [];
  const appointments: Appointment[] = [];
  const packages: ClientPackage[] = [];
  const payments: Payment[] = [];

  for (let index = 0; index < 100; index += 1) {
    const service = pick(services);
    const age = int(18, 72);
    const birthYear = new Date().getFullYear() - age;
    const birthDate = `${birthYear}-${String(int(1, 12)).padStart(2, '0')}-${String(int(1, 28)).padStart(2, '0')}`;
    const evaluationDate = addDays(today(), -int(3, 100));
    const returnDays = pick([7, 10, 14, 15, 21, 30]);
    const client: Client = {
      id: `sim-client-${index + 1}`,
      name: `${pick(firstNames)} ${pick(lastNames)}`,
      birthDate,
      phone: `62 9${int(6000, 9999)}-${String(int(1000, 9999))}`,
      email: `cliente${index + 1}@exemplo.local`,
      serviceId: service.id,
      symptoms: service.id === 'massagem' ? pick(['Dor e tensão no pescoço e ombros há algumas semanas.', 'Tensão nas costas, principalmente ao final do dia.', 'Rigidez na região cervical e lombar.']) : pick(['Cravos, oleosidade e poros aparentes.', 'Pele ressecada e sensível em algumas regiões.', 'Acne leve e manchas superficiais.']),
      painLevel: service.id === 'massagem' ? String(int(3, 9)) : '',
      extra: service.id === 'massagem' ? 'Piora com estresse e longos períodos sentada. Nega lesão recente.' : 'Usa limpeza suave e protetor solar. Sem procedimento recente.',
      objective: pick(objectives),
      health: pick(healthOptions),
      assessment: '[SIMULAÇÃO] Avaliação fictícia registrada para teste do sistema. Conduta conforme protocolo escolhido.',
      initialPhoto: '', photoConsent: true, contactConsent: true,
      evaluationDate, returnDays: String(returnDays), returnDate: addDays(today(), int(-5, 30)), returnTime: pick(['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00']),
      lastContact: random() > 0.45 ? addDays(today(), -int(0, 14)) : '',
      createdAt: evaluationDate, updatedAt: today(), createdBy: 'Barbara Liecheski',
    };
    clients.push(client);

    const sessionCount = int(0, 8);
    for (let sessionIndex = 0; sessionIndex < sessionCount; sessionIndex += 1) {
      const date = addDays(today(), -int(1, 90));
      sessions.push({
        id: `sim-session-${index + 1}-${sessionIndex + 1}`, clientId: client.id, date, serviceId: service.id,
        notes: pick(sessionNotes), beforePhoto: '', afterPhoto: '',
        nextReturn: random() > 0.55 ? addDays(today(), int(-3, 25)) : '', nextReturnTime: pick(['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00']), createdBy: 'Barbara Liecheski',
      });
    }

    if (random() > 0.38) {
      const totalSessions = pick([4, 6, 8, 10]);
      const usedSessions = int(0, totalSessions);
      const pack: ClientPackage = {
        id: `sim-package-${index + 1}`, clientId: client.id, serviceId: service.id,
        totalSessions, usedSessions, price: Math.round((service.price ?? 150) * totalSessions * pick([0.9, 0.95, 1])),
        startsAt: addDays(today(), -int(5, 80)), expiresAt: addDays(today(), int(20, 120)),
        notes: '[SIMULAÇÃO] Pacote fictício.', createdBy: 'Barbara Liecheski',
      };
      packages.push(pack);
      for (let used = 0; used < usedSessions; used += 1) {
        const paidDate = addDays(today(), -int(0, 60));
        payments.push({
          id: `sim-package-payment-${index + 1}-${used + 1}`, clientId: client.id, serviceId: service.id,
          description: `Pacote ${service.shortName} · sessão ${used + 1}/${totalSessions}`,
          amount: Math.round((pack.price / totalSessions) * 100) / 100,
          dueDate: paidDate, paidDate, method: 'Pacote', status: 'pago', packageId: pack.id, appointmentId: '', createdBy: 'Barbara Liecheski',
        });
      }
    }

    const paymentCount = int(0, 3);
    for (let paymentIndex = 0; paymentIndex < paymentCount; paymentIndex += 1) {
      const status = pick(['pago', 'pago', 'pendente', 'pendente'] as const);
      const dueDate = addDays(today(), int(-45, 20));
      payments.push({
        id: `sim-payment-${index + 1}-${paymentIndex + 1}`, clientId: client.id, serviceId: service.id,
        description: service.shortName, amount: service.price ?? 150, dueDate,
        paidDate: status === 'pago' ? dueDate : '', method: pick(['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro']),
        status, packageId: '', appointmentId: '', createdBy: 'Barbara Liecheski',
      });
    }
  }

  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  for (let dayOffset = -14; dayOffset <= 21; dayOffset += 1) {
    const date = addDays(today(), dayOffset);
    const count = int(3, 10);
    const shuffledSlots = [...timeSlots].sort(() => random() - 0.5).slice(0, count).sort();
    shuffledSlots.forEach((time, slotIndex) => {
      const client = pick(clients);
      const service = pick(services);
      appointments.push({
        id: `sim-appointment-${dayOffset + 14}-${slotIndex + 1}`, clientId: client.id, serviceId: service.id,
        date, time, status: dayOffset < 0 ? pick(['concluido', 'concluido', 'concluido', 'cancelado'] as const) : 'agendado', kind: random() > 0.72 ? 'retorno' : 'agendamento',
        notes: '[SIMULAÇÃO] Agendamento fictício.', paymentId: '', createdBy: 'Barbara Liecheski',
      });
    });
  }

  return { procedures, clients, sessions, appointments, packages, payments };
}


const accountStorageKey = (account: AccessAccount) => account.original ? storageKey : `${storageKey}_${account.id}`;
function loadAccountState(account: AccessAccount | null): AdminState {
  if (!account || typeof window === 'undefined') return emptyState;
  try {
    const saved = localStorage.getItem(accountStorageKey(account));
    const parsed = saved ? { ...emptyState, ...JSON.parse(saved) } : emptyState;
    if (account.original && new URLSearchParams(window.location.search).get('simulacao') === '1') return generateSimulationState(parsed.procedures ?? []);
    return parsed;
  } catch {
    return emptyState;
  }
}

function newClient(user: UserName): Client {
  return {
    id: uid(), name: '', birthDate: '', phone: '', email: '', serviceId: 'massagem', symptoms: '', painLevel: '', extra: '',
    objective: '', health: '', assessment: '', initialPhoto: '', photoConsent: false, contactConsent: false,
    evaluationDate: today(), returnDays: '', returnDate: '', returnTime: '09:00', lastContact: '', createdAt: today(), updatedAt: today(), createdBy: user,
  };
}

export default function AdminApp() {
  const loaded = useSyncExternalStore(() => () => undefined, () => true, () => false);
  const [accounts, setAccounts] = useState<AccessAccount[]>(() => {
    if (typeof window === 'undefined') return defaultAccounts();
    try {
      const saved = JSON.parse(localStorage.getItem(accountsKey) || '[]') as AccessAccount[];
      return saved.length ? saved.map((account) => account.original ? account : { ...account, access: 'estetica' as const }) : defaultAccounts();
    } catch { return defaultAccounts(); }
  });
  const [currentAccountId, setCurrentAccountId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const savedUser = sessionStorage.getItem(userKey);
    if (savedUser === 'Barbara Liecheski') return 'barbara';
    if (savedUser === 'Jhulliano') return 'jhulliano';
    return savedUser;
  });
  const currentAccount = accounts.find((account) => account.id === currentAccountId) ?? null;
  const user = currentAccount?.name ?? null;
  const [state, setState] = useState<AdminState>(() => loadAccountState(currentAccount));
  const [stateOwnerId, setStateOwnerId] = useState<string | null>(currentAccountId);
  const [view, setView] = useState<View>('dashboard');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [clientForm, setClientForm] = useState<Client | null>(null);
  const [appointmentForm, setAppointmentForm] = useState<Partial<Appointment>>({ date: today(), time: '09:00', serviceId: 'massagem', status: 'agendado', kind: 'agendamento' });
  const [paymentForm, setPaymentForm] = useState<Partial<Payment>>({ serviceId: 'massagem', amount: 130, dueDate: today(), status: 'pendente', method: 'Pix' });
  const [paymentFilter, setPaymentFilter] = useState<'todos' | 'pago' | 'pendente' | 'vencido'>('todos');
  const [paymentSearch, setPaymentSearch] = useState('');
  const [paymentSort, setPaymentSort] = useState('data-proxima');
  const [followSearch, setFollowSearch] = useState('');
  const [followSort, setFollowSort] = useState('data-proxima');
  const [sessionSort, setSessionSort] = useState('data-proxima');
  const [procedureForm, setProcedureForm] = useState<Partial<Service>>({ duration: 60, price: 0 });
  const [showNewSession, setShowNewSession] = useState(false);
  const [newSessionForm, setNewSessionForm] = useState({ clientId: '', newName: '', newPhone: '', serviceId: 'massagem' as ServiceId, date: today(), notes: '', nextReturn: '', nextReturnTime: '09:00', packageMode: 'none', packageId: '', totalSessions: 4, packagePrice: 520 });
  const [paymentNewClient, setPaymentNewClient] = useState({ name: '', phone: '' });
  const [appointmentNewClient, setAppointmentNewClient] = useState({ name: '', phone: '' });
  const [selectedDate, setSelectedDate] = useState(today());
  const [calendarMonth, setCalendarMonth] = useState(today().slice(0, 7));
  const importRef = useRef<HTMLInputElement>(null);
  const [accessNotice, setAccessNotice] = useState('');
  const [loginAccountId, setLoginAccountId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [settingsAccountId, setSettingsAccountId] = useState('');
  const [gearMenuAccountId, setGearMenuAccountId] = useState('');
  const [settingsForm, setSettingsForm] = useState({ name: '', photo: '', currentPassword: '', newPassword: '' });
  const [newAccountForm, setNewAccountForm] = useState({ name: '', role: 'Barbeiro', photo: '', password: '' });

  useEffect(() => {
    if (loaded && currentAccount && stateOwnerId === currentAccount.id) localStorage.setItem(accountStorageKey(currentAccount), JSON.stringify(state));
  }, [loaded, state, currentAccount, stateOwnerId]);
  useEffect(() => {
    if (loaded) localStorage.setItem(accountsKey, JSON.stringify(accounts));
  }, [loaded, accounts]);

  const allServices = currentAccount?.original ? [...services, ...(state.procedures ?? [])] : [...(state.procedures ?? [])];
  const findService = (id: ServiceId) => allServices.find((service) => service.id === id) ?? (currentAccount?.original ? services[0] : { id, name: 'Sem procedimento', shortName: 'Sem procedimento', duration: 0, price: null });
  const clientName = (id: string) => state.clients.find((client) => client.id === id)?.name ?? 'Cliente removido';
  const relevantDates = (clientId: string, serviceId?: ServiceId) => {
    const client = state.clients.find((item) => item.id === clientId);
    return [
      ...state.appointments.filter((item) => item.clientId === clientId && item.status === 'agendado' && (!serviceId || item.serviceId === serviceId)).map((item) => item.date),
      ...state.sessions.filter((session) => session.clientId === clientId && session.nextReturn && (!serviceId || session.serviceId === serviceId)).map((session) => session.nextReturn),
      ...(client?.returnDate && (!serviceId || client.serviceId === serviceId) ? [client.returnDate] : []),
    ].filter(Boolean).sort();
  };
  const referenceDate = (clientId: string, serviceId?: ServiceId) => {
    const dates = relevantDates(clientId, serviceId);
    return dates.find((date) => date >= today()) ?? dates[dates.length - 1] ?? '';
  };
  const compareByDateMode = (mode: string, aClientId: string, bClientId: string, aServiceId?: ServiceId, bServiceId?: ServiceId) => {
    const aDate = referenceDate(aClientId, aServiceId);
    const bDate = referenceDate(bClientId, bServiceId);
    if (!aDate && !bDate) return 0;
    if (!aDate) return 1;
    if (!bDate) return -1;
    if (mode === 'data-antiga') return aDate.localeCompare(bDate);
    const aFuture = aDate >= today();
    const bFuture = bDate >= today();
    if (aFuture && bFuture) return aDate.localeCompare(bDate);
    if (!aFuture && !bFuture) return bDate.localeCompare(aDate);
    return aFuture ? -1 : 1;
  };

  const dashboard = useMemo(() => {
    const month = today().slice(0, 7);
    const receivedMonth = state.payments.filter((payment) => payment.status === 'pago' && payment.paidDate.startsWith(month)).reduce((sum, payment) => sum + payment.amount, 0);
    const receivedTotal = state.payments.filter((payment) => payment.status === 'pago').reduce((sum, payment) => sum + payment.amount, 0);
    const pending = state.payments.filter((payment) => payment.status === 'pendente').reduce((sum, payment) => sum + payment.amount, 0);
    const overdue = state.payments.filter((payment) => payment.status === 'pendente' && payment.dueDate < today()).reduce((sum, payment) => sum + payment.amount, 0);
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - index));
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      return {
        key,
        label: date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
        value: state.payments.filter((payment) => payment.status === 'pago' && payment.paidDate.startsWith(key)).reduce((sum, payment) => sum + payment.amount, 0),
      };
    });
    return { receivedMonth, receivedTotal, pending, overdue, months, maxMonth: Math.max(1, ...months.map((item) => item.value)) };
  }, [state.payments]);

  const reminders = useMemo(() => state.clients.map((client) => {
    const lastSession = state.sessions.filter((session) => session.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date))[0];
    const base = client.lastContact || lastSession?.date || client.evaluationDate || client.createdAt;
    return { client, due: addDays(base, 7), lastSession };
  }).sort((a, b) => a.due.localeCompare(b.due)), [state.clients, state.sessions]);

  const pendingReminders = reminders.filter((item) => item.client.contactConsent && item.due <= today()).length;

  async function enter(account: AccessAccount, password = '') {
    if (account.passwordHash && await passwordHash(account.id, password) !== account.passwordHash) {
      setAccessNotice('Senha incorreta.');
      return;
    }
    setState(loadAccountState(account));
    setStateOwnerId(account.id);
    setCurrentAccountId(account.id);
    sessionStorage.setItem(userKey, account.id);
    setLoginAccountId('');
    setLoginPassword('');
    setAccessNotice('');
    setView('dashboard');
  }

  function logout() {
    setCurrentAccountId(null);
    sessionStorage.removeItem(userKey);
    setSettingsAccountId('');
  }

  function openSettings(account: AccessAccount) {
    setSettingsAccountId(account.id);
    setSettingsForm({ name: account.name, photo: account.photo, currentPassword: '', newPassword: '' });
    setAccessNotice('');
  }

  async function saveSettings(event: FormEvent) {
    event.preventDefault();
    const account = accounts.find((item) => item.id === settingsAccountId);
    if (!account) return;
    if (!settingsForm.name.trim()) return setAccessNotice('Informe o nome.');
    if (account.passwordHash && await passwordHash(account.id, settingsForm.currentPassword) !== account.passwordHash) return setAccessNotice('Informe a senha atual correta.');
    if (settingsForm.newPassword && settingsForm.newPassword.length < 4) return setAccessNotice('A senha precisa ter pelo menos 4 caracteres.');
    const nextHash = settingsForm.newPassword ? await passwordHash(account.id, settingsForm.newPassword) : account.passwordHash;
    setAccounts((current) => current.map((item) => item.id === account.id ? { ...item, name: settingsForm.name.trim(), photo: settingsForm.photo || item.photo, passwordHash: nextHash } : item));
    setSettingsAccountId('');
    setAccessNotice(settingsForm.newPassword ? 'Senha salva.' : 'Acesso atualizado.');
    showNotice(settingsForm.newPassword ? 'Senha salva.' : 'Acesso atualizado.');
  }

  async function createAccount(event: FormEvent) {
    event.preventDefault();
    if (!newAccountForm.name.trim()) return setAccessNotice('Informe o nome do profissional.');
    if (newAccountForm.password && newAccountForm.password.length < 4) return setAccessNotice('A senha precisa ter pelo menos 4 caracteres.');
    const id = uid();
    const account: AccessAccount = {
      id, name: newAccountForm.name.trim(), role: newAccountForm.role.trim() || 'Barbeiro', photo: newAccountForm.photo,
      passwordHash: newAccountForm.password ? await passwordHash(id, newAccountForm.password) : '', access: 'estetica',
    };
    setAccounts((current) => [...current, account]);
    setNewAccountForm({ name: '', role: 'Barbeiro', photo: '', password: '' });
    setAccessNotice(`Acesso criado para ${account.name}.`);
    showNotice(`Acesso criado para ${account.name}.`);
  }

  function removeAccount(account: AccessAccount) {
    if (!window.confirm(`Remover o acesso de ${account.name}?`)) return;
    setAccounts((current) => current.filter((item) => item.id !== account.id));
    if (settingsAccountId === account.id) setSettingsAccountId('');
    setGearMenuAccountId('');
    if (currentAccountId === account.id) {
      setCurrentAccountId(null);
      sessionStorage.removeItem(userKey);
    }
    showNotice(`Acesso de ${account.name} removido.`);
  }

  const gearMenu = (account: AccessAccount) => (
    <span className="adm-gear-wrap">
      <button type="button" className="adm-gear adm-gear-inline" aria-label={`Opções de ${account.name}`} title="Opções" onClick={() => setGearMenuAccountId((current) => current === account.id ? '' : account.id)}>⚙</button>
      {gearMenuAccountId === account.id && (
        <span className="adm-gear-menu">
          <button type="button" onClick={() => { setGearMenuAccountId(''); openSettings(account); }}>Editar</button>
          <button type="button" onClick={() => removeAccount(account)}>Remover</button>
          {account.id === currentAccountId && <button type="button" className="adm-gear-mobile-only" onClick={logout}>Sair</button>}
          {account.id === currentAccountId && <Link className="adm-gear-mobile-only" href="/">Voltar ao site</Link>}
        </span>
      )}
    </span>
  );

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 4200);
  }

  async function readPhoto(event: ChangeEvent<HTMLInputElement>, apply: (photo: string) => void) {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const image = new Image();
    image.src = dataUrl;
    await image.decode();
    const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
    apply(canvas.toDataURL('image/jpeg', 0.78));
  }

  function saveClient(event: FormEvent) {
    event.preventDefault();
    if (!clientForm || !user) return;
    if (!clientForm.name.trim() || !clientForm.phone.trim()) return showNotice('Preencha nome e telefone.');
    if (!allServices.some((service) => service.id === clientForm.serviceId)) return showNotice('Cadastre um procedimento antes de salvar o cliente.');
    if (clientForm.initialPhoto && !clientForm.photoConsent) return showNotice('Registre a autorização da foto ou remova a imagem.');
    const saved = { ...clientForm, updatedAt: today() };
    setState((current) => ({
      ...current,
      clients: current.clients.some((client) => client.id === saved.id)
        ? current.clients.map((client) => client.id === saved.id ? saved : client)
        : [...current.clients, saved],
    }));
    setClientForm(null);
    setView('clientes');
    showNotice('Ficha salva.');
  }

  function deleteClient(client: Client) {
    if (!window.confirm(`Excluir ${client.name} e todo o histórico?`)) return;
    setState((current) => ({
      ...current,
      clients: current.clients.filter((item) => item.id !== client.id),
      sessions: current.sessions.filter((item) => item.clientId !== client.id),
      appointments: current.appointments.filter((item) => item.clientId !== client.id),
      packages: current.packages.filter((item) => item.clientId !== client.id),
      payments: current.payments.filter((item) => item.clientId !== client.id),
    }));
    showNotice('Cliente excluído.');
  }

  function saveNewSession(event: FormEvent) {
    event.preventDefault();
    if (!user) return;
    if (!allServices.some((service) => service.id === newSessionForm.serviceId)) return showNotice('Cadastre um procedimento antes de salvar a sessão.');
    let client = state.clients.find((item) => item.id === newSessionForm.clientId);
    if (newSessionForm.clientId === '__new__') {
      if (!newSessionForm.newName.trim() || !newSessionForm.newPhone.trim()) return showNotice('Informe nome e telefone do novo cliente.');
      client = { ...newClient(user), name: newSessionForm.newName.trim(), phone: newSessionForm.newPhone.trim(), serviceId: newSessionForm.serviceId, evaluationDate: newSessionForm.date, returnDate: newSessionForm.nextReturn, returnTime: newSessionForm.nextReturnTime };
    }
    if (!client) return showNotice('Selecione um cliente ou cadastre um novo.');
    const session: Session = {
      id: uid(), clientId: client.id, date: newSessionForm.date, serviceId: newSessionForm.serviceId,
      notes: newSessionForm.notes.trim() || 'Sessão registrada.', beforePhoto: '', afterPhoto: '',
      nextReturn: newSessionForm.nextReturn, nextReturnTime: newSessionForm.nextReturnTime, createdBy: user,
    };
    let createdPackage: ClientPackage | null = null;
    let usedPackage: ClientPackage | null = null;
    if (newSessionForm.packageMode === 'new') {
      createdPackage = {
        id: uid(), clientId: client.id, serviceId: newSessionForm.serviceId,
        totalSessions: Math.max(1, Number(newSessionForm.totalSessions || 1)), usedSessions: 1,
        price: Number(newSessionForm.packagePrice || 0), startsAt: newSessionForm.date, expiresAt: '', notes: '', createdBy: user,
      };
    } else if (newSessionForm.packageMode === 'existing') {
      usedPackage = state.packages.find((pack) => pack.id === newSessionForm.packageId && pack.clientId === client?.id) ?? null;
      if (!usedPackage) return showNotice('Selecione o pacote do cliente.');
      if (usedPackage.usedSessions >= usedPackage.totalSessions) return showNotice('Este pacote já foi concluído.');
    }
    const packageForPayment = createdPackage ?? usedPackage;
    const payment: Payment | null = packageForPayment ? {
      id: uid(), clientId: client.id, serviceId: packageForPayment.serviceId,
      description: `Pacote ${findService(packageForPayment.serviceId).shortName} · sessão ${(createdPackage ? 1 : (usedPackage?.usedSessions ?? 0) + 1)}/${packageForPayment.totalSessions}`,
      amount: Math.round((packageForPayment.price / Math.max(1, packageForPayment.totalSessions)) * 100) / 100,
      dueDate: newSessionForm.date, paidDate: newSessionForm.date, method: 'Pacote', status: 'pago',
      packageId: packageForPayment.id, appointmentId: '', createdBy: user,
    } : null;
    const savedClient = client;
    setState((current) => ({
      ...current,
      clients: current.clients.some((item) => item.id === savedClient.id) ? current.clients : [...current.clients, savedClient],
      sessions: [session, ...current.sessions],
      packages: createdPackage
        ? [createdPackage, ...current.packages]
        : usedPackage
          ? current.packages.map((pack) => pack.id === usedPackage.id ? { ...pack, usedSessions: pack.usedSessions + 1 } : pack)
          : current.packages,
      payments: payment ? [payment, ...current.payments] : current.payments,
    }));
    setShowNewSession(false);
    setNewSessionForm({ clientId: '', newName: '', newPhone: '', serviceId: 'massagem', date: today(), notes: '', nextReturn: '', nextReturnTime: '09:00', packageMode: 'none', packageId: '', totalSessions: 4, packagePrice: 520 });
    showNotice(payment ? `Sessão salva. ${money(payment.amount)} entrou no faturamento.` : 'Sessão salva.');
  }

  function saveAppointment(event: FormEvent) {
    event.preventDefault();
    if (!user || !appointmentForm.clientId || !appointmentForm.date || !appointmentForm.time) return showNotice('Escolha cliente, data e horário.');
    if (!allServices.some((service) => service.id === appointmentForm.serviceId)) return showNotice('Cadastre um procedimento antes de agendar.');
    let client = state.clients.find((item) => item.id === appointmentForm.clientId);
    if (appointmentForm.clientId === '__new__') {
      if (!appointmentNewClient.name.trim() || !appointmentNewClient.phone.trim()) return showNotice('Informe nome e telefone do novo cliente.');
      client = { ...newClient(user), name: appointmentNewClient.name.trim(), phone: appointmentNewClient.phone.trim(), serviceId: appointmentForm.serviceId ?? 'massagem' };
    }
    if (!client) return showNotice('Selecione um cliente ou cadastre um novo.');
    const savedClient = client;
    const appointment: Appointment = {
      id: appointmentForm.id ?? uid(), clientId: savedClient.id, serviceId: appointmentForm.serviceId ?? 'massagem',
      date: appointmentForm.date, time: appointmentForm.time, status: appointmentForm.status ?? 'agendado', kind: appointmentForm.kind ?? 'agendamento',
      notes: appointmentForm.notes ?? '', paymentId: appointmentForm.paymentId ?? '', createdBy: user,
    };
    setState((current) => ({
      ...current,
      clients: current.clients.some((item) => item.id === savedClient.id) ? current.clients : [...current.clients, savedClient],
      appointments: current.appointments.some((item) => item.id === appointment.id)
        ? current.appointments.map((item) => item.id === appointment.id ? appointment : item)
        : [...current.appointments, appointment],
    }));
    setSelectedDate(appointment.date);
    setCalendarMonth(appointment.date.slice(0, 7));
    setAppointmentForm({ date: appointment.date, time: '09:00', serviceId: 'massagem', status: 'agendado', kind: 'agendamento' });
    setAppointmentNewClient({ name: '', phone: '' });
    showNotice('Agendamento salvo.');
  }

  function completeAppointment(appointment: Appointment) {
    if (!user) return;
    if (appointment.kind === 'retorno') {
      const session: Session = {
        id: uid(), clientId: appointment.clientId, date: appointment.date, serviceId: appointment.serviceId,
        notes: 'Retorno concluído.', beforePhoto: '', afterPhoto: '', nextReturn: '', nextReturnTime: '', createdBy: user,
      };
      setState((current) => ({
        ...current,
        appointments: current.appointments.map((item) => item.id === appointment.id ? { ...item, status: 'concluido' } : item),
        sessions: [session, ...current.sessions],
        clients: current.clients.map((client) => client.id === appointment.clientId && client.returnDate === appointment.date ? { ...client, returnDate: '', returnTime: '', lastContact: today(), updatedAt: today() } : client),
      }));
      showNotice('Retorno concluído e registrado na ficha do cliente.');
      return;
    }
    const service = findService(appointment.serviceId);
    const payment: Payment = {
      id: uid(), clientId: appointment.clientId, serviceId: appointment.serviceId, description: service.shortName,
      amount: service.price ?? 0, dueDate: appointment.date, paidDate: '', method: 'Pix', status: 'pendente',
      packageId: '', appointmentId: appointment.id, createdBy: user,
    };
    setState((current) => ({
      ...current,
      appointments: current.appointments.map((item) => item.id === appointment.id ? { ...item, status: 'concluido', paymentId: item.paymentId || payment.id } : item),
      payments: appointment.paymentId ? current.payments : [payment, ...current.payments],
    }));
    showNotice(service.price ? 'Atendimento concluído e cobrança pendente criada.' : 'Atendimento concluído. Informe o valor na cobrança pendente.');
  }

  function completeReturn(returnItem: { id: string; clientId: string; source: 'client' | 'session'; sourceId: string; serviceId: ServiceId }) {
    if (!user) return;
    const session: Session = {
      id: uid(), clientId: returnItem.clientId, date: selectedDate, serviceId: returnItem.serviceId,
      notes: 'Retorno concluído.', beforePhoto: '', afterPhoto: '', nextReturn: '', nextReturnTime: '', createdBy: user,
    };
    setState((current) => ({
      ...current,
      sessions: [session, ...current.sessions.map((item) => returnItem.source === 'session' && item.id === returnItem.sourceId ? { ...item, nextReturn: '', nextReturnTime: '' } : item)],
      clients: current.clients.map((client) => client.id === returnItem.clientId ? { ...client, returnDate: returnItem.source === 'client' ? '' : client.returnDate, returnTime: returnItem.source === 'client' ? '' : client.returnTime, lastContact: today(), updatedAt: today() } : client),
    }));
    showNotice('Retorno concluído e registrado na ficha do cliente.');
  }

  function saveProcedure(event: FormEvent) {
    event.preventDefault();
    if (!procedureForm.name?.trim()) return showNotice('Informe o nome do procedimento.');
    const procedure: Service = {
      id: procedureForm.id ?? `procedimento-${uid()}`,
      name: procedureForm.name.trim(),
      shortName: procedureForm.shortName?.trim() || procedureForm.name.trim(),
      duration: Number(procedureForm.duration || 60),
      price: procedureForm.price === null || procedureForm.price === undefined ? null : Number(procedureForm.price),
    };
    setState((current) => ({
      ...current,
      procedures: (current.procedures ?? []).some((item) => item.id === procedure.id)
        ? current.procedures.map((item) => item.id === procedure.id ? procedure : item)
        : [...(current.procedures ?? []), procedure],
    }));
    setProcedureForm({ duration: 60, price: 0 });
    showNotice('Procedimento cadastrado.');
  }

  function savePayment(event: FormEvent) {
    event.preventDefault();
    if (!user || !paymentForm.clientId) return showNotice('Escolha o cliente do pagamento.');
    if (!allServices.some((service) => service.id === paymentForm.serviceId)) return showNotice('Cadastre um procedimento antes de salvar o pagamento.');
    let paymentClient = state.clients.find((item) => item.id === paymentForm.clientId);
    if (paymentForm.clientId === '__new__') {
      if (!paymentNewClient.name.trim() || !paymentNewClient.phone.trim()) return showNotice('Informe nome e telefone do novo cliente.');
      paymentClient = { ...newClient(user), name: paymentNewClient.name.trim(), phone: paymentNewClient.phone.trim(), serviceId: paymentForm.serviceId ?? 'massagem' };
    }
    if (!paymentClient) return showNotice('Escolha o cliente do pagamento.');
    const payment: Payment = {
      id: paymentForm.id ?? uid(), clientId: paymentClient.id, serviceId: paymentForm.serviceId ?? 'massagem',
      description: paymentForm.description || findService(paymentForm.serviceId ?? 'massagem').shortName,
      amount: Number(paymentForm.amount || 0), dueDate: paymentForm.dueDate || today(),
      paidDate: paymentForm.status === 'pago' ? paymentForm.paidDate || today() : '', method: paymentForm.method || 'Pix',
      status: paymentForm.status ?? 'pendente', packageId: paymentForm.packageId ?? '', appointmentId: paymentForm.appointmentId ?? '', createdBy: user,
    };
    const savedPaymentClient = paymentClient;
    setState((current) => ({
      ...current,
      clients: current.clients.some((item) => item.id === savedPaymentClient.id) ? current.clients : [...current.clients, savedPaymentClient],
      payments: current.payments.some((item) => item.id === payment.id)
        ? current.payments.map((item) => item.id === payment.id ? payment : item)
        : [payment, ...current.payments],
    }));
    setPaymentForm({ serviceId: 'massagem', amount: 130, dueDate: today(), status: 'pendente', method: 'Pix' });
    setPaymentNewClient({ name: '', phone: '' });
    showNotice('Pagamento salvo.');
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `stujhu-admin-backup-${today()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.clients) || !Array.isArray(parsed.payments)) throw new Error('invalid');
      if (window.confirm('Substituir os registros atuais pelo backup?')) {
        setState({ ...emptyState, ...parsed });
        showNotice('Backup restaurado.');
      }
    } catch {
      showNotice('Backup inválido.');
    }
    event.target.value = '';
  }

  function downloadPdf(client: Client) {
    const sessions = state.sessions.filter((session) => session.clientId === client.id);
    const printWindow = window.open('', '_blank');
    if (!printWindow) return showNotice('Permita pop-ups para gerar o PDF.');
    const rows = [
      ['Nome', client.name], ['Nascimento', `${formatDate(client.birthDate)} · ${ageFrom(client.birthDate)} anos`],
      ['Telefone', client.phone], ['E-mail', client.email], ['Serviço', findService(client.serviceId).name],
      ['Queixas e sintomas', client.symptoms], ['Intensidade da dor', client.painLevel], ['Avaliação complementar', client.extra],
      ['Objetivo', client.objective], ['Saúde, medicamentos e alergias', client.health],
      ['Avaliação profissional e conduta', client.assessment], ['Avaliação', formatDate(client.evaluationDate)],
      ['Retorno sugerido', formatDate(client.returnDate)],
    ];
    printWindow.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Ficha - ${escapeHtml(client.name)}</title><style>body{font-family:Arial,sans-serif;color:#171914;margin:42px}h1{font-family:Georgia,serif;font-size:38px;margin:0}.brand{letter-spacing:.22em;font-size:11px;color:#5b6a4c}table{width:100%;border-collapse:collapse;margin-top:28px}td{border-bottom:1px solid #ddd;padding:11px;vertical-align:top}td:first-child{width:230px;font-weight:bold}img{max-width:240px;max-height:300px;object-fit:cover;margin:18px 12px 0 0}.session{border-top:1px solid #bbb;margin-top:24px;padding-top:16px}small{color:#666}@media print{button{display:none}}</style></head><body><div class="brand">STUJHU · ESTÉTICA</div><h1>Ficha clínica</h1><p>Barbara Liecheski · Esteticista</p>${client.initialPhoto ? `<img src="${client.initialPhoto}" alt="Foto inicial">` : ''}<table>${rows.map(([label, value]) => `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(value || 'Não informado')}</td></tr>`).join('')}</table><h2>Histórico de sessões</h2>${sessions.length ? sessions.map((session) => `<div class="session"><strong>${formatDate(session.date)} · ${escapeHtml(findService(session.serviceId).shortName)}</strong><p>${escapeHtml(session.notes)}</p>${session.beforePhoto ? `<img src="${session.beforePhoto}" alt="Antes">` : ''}${session.afterPhoto ? `<img src="${session.afterPhoto}" alt="Depois">` : ''}</div>`).join('') : '<p>Nenhuma sessão registrada.</p>'}<p><small>Documento gerado em ${formatDate(today())}. Dados sensíveis de uso interno.</small></p><script>window.onload=()=>window.print()</script></body></html>`);
    printWindow.document.close();
  }

  const settingsAccount = accounts.find((account) => account.id === settingsAccountId);
  const settingsPanel = settingsAccount ? (
    <form className="adm-panel adm-form adm-settings-panel" onSubmit={saveSettings}>
      <div className="adm-panel-head"><div><p className="adm-eyebrow">Configurações do acesso</p><h2>{settingsAccount.name}</h2></div><button type="button" className="adm-secondary" onClick={() => setSettingsAccountId('')}>Fechar</button></div>
      {settingsForm.photo && <img className="adm-settings-photo" src={settingsForm.photo} alt={settingsForm.name} />}
      <label>Alterar foto<input type="file" accept="image/*" onChange={(event) => readPhoto(event, (photo) => setSettingsForm((current) => ({ ...current, photo })))} /></label>
      <label>Alterar nome<input required value={settingsForm.name} onChange={(event) => setSettingsForm({ ...settingsForm, name: event.target.value })} /></label>
      {settingsAccount.passwordHash && <label>Senha atual<input required type="password" value={settingsForm.currentPassword} onChange={(event) => setSettingsForm({ ...settingsForm, currentPassword: event.target.value })} /></label>}
      <label>{settingsAccount.passwordHash ? 'Mudar senha' : 'Criar senha'}<input type="password" placeholder={settingsAccount.passwordHash ? 'Nova senha (opcional)' : 'Defina uma senha'} value={settingsForm.newPassword} onChange={(event) => setSettingsForm({ ...settingsForm, newPassword: event.target.value })} /></label>
      {accessNotice && <p className="adm-notice">{accessNotice}</p>}
      <button className="adm-primary">Salvar configurações</button>
    </form>
  ) : null;

  if (!loaded) return <div className="adm-loading">Carregando StuJhu...</div>;

  if (!user || !currentAccount) {
    return (
      <main className="adm-login">
        <section className="adm-login-card">
          <img className="adm-logo" src="/assets/logo-stujhu-preta.svg" alt="StuJhu" />
          <p>Ficha clínica, agenda, pacotes, pagamentos e faturamento em um só lugar.</p>
          <div className="adm-login-users">
            {accounts.map((account) => (
              <div className="adm-login-account" key={account.id}>
                <button type="button" onClick={() => account.passwordHash ? setLoginAccountId(account.id) : enter(account)}>
                  {account.photo ? <img src={account.photo} alt={account.name} /> : <span className="adm-account-initial">{account.name.slice(0, 1).toUpperCase()}</span>}
                  <strong>{account.name}</strong><small>{account.role}</small>
                </button>
              </div>
            ))}
          </div>
          {loginAccountId && (() => {
            const account = accounts.find((item) => item.id === loginAccountId);
            return account ? (
              <form className="adm-form adm-login-password" onSubmit={(event) => { event.preventDefault(); enter(account, loginPassword); }}>
                <label>Senha de {account.name}<input autoFocus required type="password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} /></label>
                <button className="adm-primary">Entrar</button>
              </form>
            ) : null;
          })()}
          {accessNotice && !settingsPanel && <p className="adm-notice">{accessNotice}</p>}
          {settingsPanel}
          <div className="adm-cloud-note">
            <strong>Prévia para aprovação.</strong> Os acessos e senhas desta prévia ficam neste aparelho. Não cadastre clientes reais nesta prévia.
          </div>
        </section>
      </main>
    );
  }

  const isJhulliano = currentAccount.access === 'barbearia';
  const isOriginalJhulliano = currentAccount.id === 'jhulliano';
  const nav: Array<[View, string]> = isOriginalJhulliano
    ? [['dashboard', 'Calendário'], ['agendamento', 'Agendamento'], ['acessos', 'Acessos']]
    : isJhulliano
    ? [['dashboard', 'Calendário']]
    : [
      ['dashboard', 'Visão geral'], ['clientes', 'Sessões'], ['pacotes', 'Cadastros'],
      ['pagamentos', 'Pagamentos'], ['acompanhamento', `Acompanhamento${pendingReminders ? ` (${pendingReminders})` : ''}`],
    ];
  const filteredClients = state.clients.filter((client) => `${client.name} ${client.phone}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => compareByDateMode(sessionSort, a.id, b.id));
  const upcoming = state.appointments.filter((item) => item.date >= today() && item.status === 'agendado').sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const filteredPayments = state.payments.filter((payment) => {
    const matchesSearch = `${clientName(payment.clientId)} ${payment.description}`.toLowerCase().includes(paymentSearch.toLowerCase());
    if (!matchesSearch) return false;
    if (paymentFilter === 'todos') return true;
    if (paymentFilter === 'vencido') return payment.status === 'pendente' && payment.dueDate < today();
    return payment.status === paymentFilter;
  }).sort((a, b) => {
    const paymentDate = (payment: Payment) => payment.status === 'pago' && payment.paidDate ? payment.paidDate : payment.dueDate;
    if (paymentSort === 'valor-desc') return b.amount - a.amount;
    if (paymentSort === 'valor-asc') return a.amount - b.amount;
    if (paymentSort === 'az') return clientName(a.clientId).localeCompare(clientName(b.clientId), 'pt-BR');
    if (paymentSort === 'za') return clientName(b.clientId).localeCompare(clientName(a.clientId), 'pt-BR');
    if (paymentSort === 'data-antiga') return paymentDate(a).localeCompare(paymentDate(b));
    const aFuture = paymentDate(a) >= today();
    const bFuture = paymentDate(b) >= today();
    if (aFuture && bFuture) return paymentDate(a).localeCompare(paymentDate(b));
    if (!aFuture && !bFuture) return paymentDate(b).localeCompare(paymentDate(a));
    return aFuture ? -1 : 1;
  });
  const followPackages = state.packages.filter((pack) => clientName(pack.clientId).toLowerCase().includes(followSearch.toLowerCase())).sort((a, b) => {
    if (followSort === 'sessoes-desc') return b.totalSessions - a.totalSessions;
    if (followSort === 'sessoes-asc') return a.totalSessions - b.totalSessions;
    if (followSort === 'restantes-asc') return (a.totalSessions - a.usedSessions) - (b.totalSessions - b.usedSessions);
    if (followSort === 'restantes-desc') return (b.totalSessions - b.usedSessions) - (a.totalSessions - a.usedSessions);
    if (followSort === 'az') return clientName(a.clientId).localeCompare(clientName(b.clientId), 'pt-BR');
    if (followSort === 'za') return clientName(b.clientId).localeCompare(clientName(a.clientId), 'pt-BR');
    return compareByDateMode(followSort, a.clientId, b.clientId, a.serviceId, b.serviceId);
  });
  const followReminders = reminders.filter(({ client }) => client.name.toLowerCase().includes(followSearch.toLowerCase())).sort((a, b) => {
    const sessionCount = (clientId: string) => state.sessions.filter((session) => session.clientId === clientId).length;
    if (followSort === 'sessoes-desc') return sessionCount(b.client.id) - sessionCount(a.client.id);
    if (followSort === 'sessoes-asc') return sessionCount(a.client.id) - sessionCount(b.client.id);
    if (followSort === 'az') return a.client.name.localeCompare(b.client.name, 'pt-BR');
    if (followSort === 'za') return b.client.name.localeCompare(a.client.name, 'pt-BR');
    return compareByDateMode(followSort, a.client.id, b.client.id);
  });
  const [calendarYear, calendarMonthNumber] = calendarMonth.split('-').map(Number);
  const calendarFirstDay = new Date(calendarYear, calendarMonthNumber - 1, 1);
  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarYear, calendarMonthNumber - 1, index - calendarFirstDay.getDay() + 1);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return { value, day: date.getDate(), currentMonth: date.getMonth() === calendarMonthNumber - 1 };
  });
  const selectedAppointments = state.appointments.filter((item) => item.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));
  const selectedReturns = [
    ...state.clients.filter((client) => client.returnDate === selectedDate).map((client) => ({ id: `client-${client.id}`, clientId: client.id, label: 'Retorno da ficha', time: client.returnTime || '', source: 'client' as const, sourceId: client.id, serviceId: client.serviceId })),
    ...state.sessions.filter((session) => session.nextReturn === selectedDate).map((session) => ({ id: `session-${session.id}`, clientId: session.clientId, label: `Retorno após sessão de ${formatDate(session.date)}`, time: session.nextReturnTime || '', source: 'session' as const, sourceId: session.id, serviceId: session.serviceId })),
  ].sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
  const selectedDayItems = [
    ...selectedAppointments.map((item) => ({ id: item.id, clientId: item.clientId, time: item.time, kind: item.kind ?? 'agendamento', title: `${item.time} · ${item.kind === 'retorno' ? 'Retorno' : 'Agendamento'} · ${clientName(item.clientId)}`, detail: `${findService(item.serviceId).shortName} · ${findService(item.serviceId).duration} min · ${item.status}`, notes: item.notes, appointment: item, returnItem: null })),
    ...selectedReturns.map((item) => ({ id: item.id, clientId: item.clientId, time: item.time || '99:99', kind: 'retorno' as const, title: `${item.time ? `${item.time} · ` : ''}Retorno · ${clientName(item.clientId)}`, detail: `${item.label}${item.time ? '' : ' · horário não definido'}`, notes: '', appointment: null, returnItem: item })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  const todaySchedule = [
    ...state.appointments.filter((item) => item.date === today() && item.status === 'agendado').map((item) => ({ id: item.id, time: item.time, label: `${item.kind === 'retorno' ? 'Retorno' : 'Agendamento'} · ${clientName(item.clientId)}`, detail: findService(item.serviceId).shortName })),
    ...state.clients.filter((client) => client.returnDate === today()).map((client) => ({ id: `today-return-${client.id}`, time: client.returnTime || '99:99', label: `Retorno · ${client.name}`, detail: findService(client.serviceId).shortName })),
    ...state.sessions.filter((session) => session.nextReturn === today()).map((session) => ({ id: `today-session-return-${session.id}`, time: session.nextReturnTime || '99:99', label: `Retorno · ${clientName(session.clientId)}`, detail: findService(session.serviceId).shortName })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  const moveCalendar = (months: number) => {
    const date = new Date(calendarYear, calendarMonthNumber - 1 + months, 1);
    setCalendarMonth(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
  };
  const selectCalendarDate = (value: string) => {
    setSelectedDate(value);
    setCalendarMonth(value.slice(0, 7));
    setAppointmentForm((current) => ({ ...current, date: value }));
  };

  const calendarPanel = (
                <div className="adm-calendar" aria-label="Calendário da agenda">
                  <div className="adm-calendar-head">
                    <button type="button" onClick={() => moveCalendar(-1)} aria-label="Mês anterior">‹</button>
                    <strong>{calendarFirstDay.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</strong>
                    <button type="button" onClick={() => moveCalendar(1)} aria-label="Próximo mês">›</button>
                  </div>
                  <div className="adm-calendar-week">{['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => <span key={day}>{day}</span>)}</div>
                  <div className="adm-calendar-days">
                    {calendarDays.map((day) => {
                      const appointmentCount = state.appointments.filter((item) => item.date === day.value && item.status !== 'cancelado' && item.kind !== 'retorno').length;
                      const returnCount = state.appointments.filter((item) => item.date === day.value && item.status !== 'cancelado' && item.kind === 'retorno').length + state.clients.filter((client) => client.returnDate === day.value).length + state.sessions.filter((session) => session.nextReturn === day.value).length;
                      return (
                        <button
                          type="button"
                          key={day.value}
                          className={`${day.currentMonth ? '' : 'outside'} ${day.value === selectedDate ? 'selected' : ''} ${day.value === today() ? 'today' : ''}`}
                          onClick={() => selectCalendarDate(day.value)}
                          aria-label={`${formatDate(day.value)}: ${appointmentCount} agendamento(s), ${returnCount} retorno(s)`}
                        >
                          <span>{day.day}</span>
                          {(appointmentCount > 0 || returnCount > 0) && <small>{appointmentCount ? `${appointmentCount} agenda` : ''}{appointmentCount && returnCount ? ' · ' : ''}{returnCount ? `${returnCount} retorno` : ''}</small>}
                        </button>
                      );
                    })}
                  </div>
                  <button type="button" className="adm-secondary adm-calendar-today" onClick={() => selectCalendarDate(today())}>Hoje</button>
                </div>
  );
  const renderDayList = (readOnly: boolean) => (
              <div className="adm-day-list">
                <h3>{formatDate(selectedDate)}</h3>
                <p className="adm-eyebrow">Agendamentos do dia</p>
                {selectedDayItems.map((item) => (
                  <div className="adm-row adm-row-actions" key={item.id}>
                    <div><strong>{item.title}</strong><small>{item.detail}{readOnly ? ' (Barbara Liecheski)' : ''}</small>{item.notes && <small>{item.notes}</small>}</div>
                    {!readOnly && item.appointment && <div className="adm-actions">
                      {item.appointment.status === 'agendado' && <button onClick={() => completeAppointment(item.appointment)}>Concluir</button>}
                      {item.appointment.status === 'agendado' && <button onClick={() => setState((current) => ({ ...current, appointments: current.appointments.map((entry) => entry.id === item.appointment?.id ? { ...entry, status: 'cancelado' } : entry) }))}>Cancelar</button>}
                      <button onClick={() => setState((current) => ({ ...current, appointments: current.appointments.filter((entry) => entry.id !== item.appointment?.id) }))}>Excluir</button>
                    </div>}
                    {!readOnly && !item.appointment && item.returnItem && <div className="adm-actions"><button onClick={() => completeReturn(item.returnItem)}>Concluir</button><a href={`/admin/ficha?id=${item.clientId}`} target="_blank" rel="noreferrer">Abrir ficha</a></div>}
                  </div>
                ))}
                {!selectedDayItems.length && <p className="adm-empty">Nenhum agendamento ou retorno neste dia.</p>}
                <p className="adm-eyebrow adm-section-label">Sessões registradas no dia</p>
                {state.sessions.filter((session) => session.date === selectedDate).map((session) => <div className="adm-row" key={session.id}><div><strong>{clientName(session.clientId)}</strong><small>{findService(session.serviceId).shortName}</small><small>{session.notes}</small></div></div>)}
                {!state.sessions.some((session) => session.date === selectedDate) && <p className="adm-empty">Nenhuma sessão registrada neste dia.</p>}
              </div>
  );

  const appointmentPanel = (
            <section className="adm-panel">
              <div className="adm-panel-head"><div><p className="adm-eyebrow">Agenda</p><h2>Agendar atendimento</h2></div></div>
              <div className="adm-agenda-layout">
                <form className="adm-form" onSubmit={saveAppointment}>
                  <label>Tipo<select value={appointmentForm.kind ?? 'agendamento'} onChange={(event) => setAppointmentForm({ ...appointmentForm, kind: event.target.value as Appointment['kind'] })}><option value="agendamento">Agendamento</option><option value="retorno">Retorno</option></select></label>
                  <label>Cliente<select required value={appointmentForm.clientId ?? ''} onChange={(event) => setAppointmentForm({ ...appointmentForm, clientId: event.target.value })}><option value="">Selecione</option><option value="__new__">+ Novo cliente (não cadastrado)</option>{state.clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label>{appointmentForm.clientId === '__new__' && <div className="adm-fields-2"><label>Nome do novo cliente<input required value={appointmentNewClient.name} onChange={(event) => setAppointmentNewClient({ ...appointmentNewClient, name: event.target.value })} /></label><label>Telefone / WhatsApp<input required type="tel" value={appointmentNewClient.phone} onChange={(event) => setAppointmentNewClient({ ...appointmentNewClient, phone: event.target.value })} /></label></div>}
                  <label>Serviço<select value={appointmentForm.serviceId} onChange={(event) => setAppointmentForm({ ...appointmentForm, serviceId: event.target.value as ServiceId })}>{allServices.map((service) => <option key={service.id} value={service.id}>{service.shortName} · {service.duration} min{service.price ? ` · ${money(service.price)}` : ''}</option>)}</select></label>
                  <div className="adm-fields-2"><label>Data<input required type="date" value={appointmentForm.date ?? selectedDate} onChange={(event) => selectCalendarDate(event.target.value)} /></label><label>Horário<input required type="time" value={appointmentForm.time ?? ''} onChange={(event) => setAppointmentForm({ ...appointmentForm, time: event.target.value })} /></label></div>
                  <label>Observações<textarea value={appointmentForm.notes ?? ''} onChange={(event) => setAppointmentForm({ ...appointmentForm, notes: event.target.value })} /></label>
                  <button className="adm-primary">Salvar agendamento</button>
                </form>

                {calendarPanel}
              </div>

              {renderDayList(false)}
            </section>
  );

  const renderClientForm = () => clientForm ? (
              <form className="adm-panel adm-form" onSubmit={saveClient}>
                <div className="adm-panel-head"><div><p className="adm-eyebrow">01 · Identificação</p><h2>{state.clients.some((client) => client.id === clientForm.id) ? 'Editar ficha' : 'Novo cliente'}</h2></div><button type="button" className="adm-secondary" onClick={() => setClientForm(null)}>Fechar</button></div>
                <label>Nome completo<input required value={clientForm.name} onChange={(event) => setClientForm({ ...clientForm, name: event.target.value })} /></label>
                <div className="adm-fields-3">
                  <label>Data de nascimento<input type="date" max={today()} value={clientForm.birthDate} onChange={(event) => setClientForm({ ...clientForm, birthDate: event.target.value })} /></label>
                  <label>Idade<input readOnly value={ageFrom(clientForm.birthDate)} /></label>
                  <label>Telefone / WhatsApp<input required type="tel" value={clientForm.phone} onChange={(event) => setClientForm({ ...clientForm, phone: event.target.value })} /></label>
                </div>
                <label>E-mail<input type="email" value={clientForm.email} onChange={(event) => setClientForm({ ...clientForm, email: event.target.value })} /></label>
                <label>Serviço<select value={clientForm.serviceId} onChange={(event) => setClientForm({ ...clientForm, serviceId: event.target.value as ServiceId })}>{allServices.map((service) => <option key={service.id} value={service.id}>{service.name} · {service.duration} min{service.price ? ` · ${money(service.price)}` : ''}</option>)}</select></label>
                <p className="adm-eyebrow adm-section-label">02 · Anamnese</p>
                <label>{clientForm.serviceId === 'massagem' ? 'Quais sintomas sente? Onde e há quanto tempo?' : 'Quais queixas apresenta? Acne, cravos, oleosidade, ressecamento ou sensibilidade?'}<textarea value={clientForm.symptoms} onChange={(event) => setClientForm({ ...clientForm, symptoms: event.target.value })} /></label>
                {clientForm.serviceId === 'massagem' && <label>Intensidade da dor (0 a 10)<input type="number" min="0" max="10" value={clientForm.painLevel} onChange={(event) => setClientForm({ ...clientForm, painLevel: event.target.value })} /></label>}
                <label>{clientForm.serviceId === 'massagem' ? 'O que piora ou melhora? Há lesão, febre, suspeita de trombose ou uso de anticoagulantes?' : 'Como é sua pele? Usa ácidos, retinoides ou fez procedimentos recentes? Há feridas, herpes ou irritação?'}<textarea value={clientForm.extra} onChange={(event) => setClientForm({ ...clientForm, extra: event.target.value })} /></label>
                <label>Principal objetivo<textarea value={clientForm.objective} onChange={(event) => setClientForm({ ...clientForm, objective: event.target.value })} /></label>
                <label>Doenças, alergias, medicamentos ou cirurgia recente<textarea value={clientForm.health} onChange={(event) => setClientForm({ ...clientForm, health: event.target.value })} /></label>
                <label>Avaliação profissional, contraindicações e conduta<textarea value={clientForm.assessment} onChange={(event) => setClientForm({ ...clientForm, assessment: event.target.value })} /></label>
                <label>Foto inicial<input type="file" accept="image/*" onChange={(event) => readPhoto(event, (photo) => setClientForm((current) => current ? { ...current, initialPhoto: photo } : current))} /></label>
                {clientForm.initialPhoto && <div className="adm-photo-preview"><img src={clientForm.initialPhoto} alt="Foto inicial" /><button type="button" onClick={() => setClientForm({ ...clientForm, initialPhoto: '' })}>Remover foto</button></div>}
                <label className="adm-check"><input type="checkbox" checked={clientForm.photoConsent} onChange={(event) => setClientForm({ ...clientForm, photoConsent: event.target.checked })} /> Autorização registrada para fotos de acompanhamento</label>
                <label className="adm-check"><input type="checkbox" checked={clientForm.contactConsent} onChange={(event) => setClientForm({ ...clientForm, contactConsent: event.target.checked })} /> Autoriza contato para retorno</label>
                <p className="adm-eyebrow adm-section-label">03 · Acompanhamento</p>
                <div className="adm-fields-3">
                  <label>Data da avaliação<input type="date" value={clientForm.evaluationDate} onChange={(event) => setClientForm({ ...clientForm, evaluationDate: event.target.value, returnDate: clientForm.returnDays ? addDays(event.target.value, Number(clientForm.returnDays)) : clientForm.returnDate })} /></label>
                  <label>Retorno em quantos dias?<input type="number" min="1" value={clientForm.returnDays} onChange={(event) => setClientForm({ ...clientForm, returnDays: event.target.value, returnDate: event.target.value ? addDays(clientForm.evaluationDate, Number(event.target.value)) : '' })} /></label>
                  <label>Data do retorno<input type="date" value={clientForm.returnDate} onChange={(event) => setClientForm({ ...clientForm, returnDate: event.target.value })} /></label><label>Horário do retorno<input type="time" value={clientForm.returnTime ?? ''} onChange={(event) => setClientForm({ ...clientForm, returnTime: event.target.value })} /></label>
                </div>
                <button className="adm-primary">Salvar ficha</button>
              </form>
  ) : null;

  return (
    <main className="adm-shell">
      <aside className="adm-sidebar">
        <div className="adm-brand"><img className="adm-logo adm-logo-sidebar" src="/assets/logo-stujhu-preta.svg" alt="StuJhu" /></div>
        <nav>{nav.map(([id, label]) => <button key={id} className={view === id ? 'active' : ''} onClick={() => setView(id)}>{label}</button>)}</nav>
        <div className="adm-user">{currentAccount.photo ? <img src={currentAccount.photo} alt={user} /> : <span className="adm-account-initial adm-account-initial-small">{user.slice(0, 1).toUpperCase()}</span>}<div><strong>{user}</strong><small>{currentAccount.role}</small></div>{gearMenu(currentAccount)}</div>
        <div className="adm-sidebar-actions"><button className="adm-ghost" onClick={logout}>Sair</button><Link className="adm-site-link" href="/">Voltar ao site</Link></div>
      </aside>

      <section className="adm-content">
        <header className="adm-topbar">
          <div><p className="adm-eyebrow">{isJhulliano ? 'StuJhu · Barbearia' : `Procedimentos estéticos · ${user}`}</p><h1>{nav.find(([id]) => id === view)?.[1]}</h1></div>
          {!isJhulliano && <div className="adm-top-actions">
            <button className="adm-secondary" onClick={() => { const simulation = generateSimulationState(state.procedures ?? []); setState((current) => ({ procedures: current.procedures ?? [], clients: [...current.clients.filter((item) => !item.id.startsWith('sim-')), ...simulation.clients], sessions: [...current.sessions.filter((item) => !item.id.startsWith('sim-')), ...simulation.sessions], appointments: [...current.appointments.filter((item) => !item.id.startsWith('sim-')), ...simulation.appointments], packages: [...current.packages.filter((item) => !item.id.startsWith('sim-')), ...simulation.packages], payments: [...current.payments.filter((item) => !item.id.startsWith('sim-')), ...simulation.payments] })); showNotice('Simulação carregada: 100 clientes fictícios.'); }}>Simular 100 clientes</button>
            {state.clients.some((client) => client.id.startsWith('sim-')) && <button className="adm-secondary" onClick={() => { setState((current) => ({ ...current, clients: current.clients.filter((item) => !item.id.startsWith('sim-')), sessions: current.sessions.filter((item) => !item.id.startsWith('sim-')), appointments: current.appointments.filter((item) => !item.id.startsWith('sim-')), packages: current.packages.filter((item) => !item.id.startsWith('sim-')), payments: current.payments.filter((item) => !item.id.startsWith('sim-')) })); showNotice('Simulação removida.'); }}>Limpar simulação</button>}
            <button className="adm-secondary" onClick={exportBackup}>Exportar backup</button>
            <button className="adm-secondary" onClick={() => importRef.current?.click()}>Restaurar</button>
            <input ref={importRef} hidden type="file" accept=".json" onChange={importBackup} />
            <button className="adm-primary" onClick={() => { setView('pacotes'); setClientForm(newClient(user)); }}>+ Novo cliente</button>
          </div>}
        </header>
        <div className="adm-preview-banner">Prévia funcional neste aparelho. Login real e sincronização em nuvem entram na ativação do banco.</div>
        {notice && <div className="adm-notice" role="status">{notice}</div>}
        {settingsPanel}

        {view === 'dashboard' && isJhulliano && (
          <section className="adm-panel">
            <div className="adm-panel-head"><div><p className="adm-eyebrow">StuJhu · Estética</p><h2>Calendário</h2><p className="adm-muted">Clique em uma data para ver horários marcados, retornos e sessões.</p></div></div>
            {calendarPanel}
          </section>
        )}

        {view === 'agendamento' && isOriginalJhulliano && (
          <section className="adm-panel">
            <div className="adm-panel-head"><div><p className="adm-eyebrow">StuJhu · Barbearia</p><h2>Agendamento</h2></div></div>
            {renderDayList(false)}
          </section>
        )}

        {view === 'acessos' && isOriginalJhulliano && (
          <section className="adm-panel">
            <div className="adm-panel-head"><div><p className="adm-eyebrow">Profissionais da barbearia</p><h2>Acessos</h2><p className="adm-muted">Crie acessos para outros profissionais e remova contas quando necessário.</p></div></div>
            <form className="adm-form" onSubmit={createAccount}>
              <div className="adm-fields-2">
                <label>Nome do profissional<input required value={newAccountForm.name} onChange={(event) => setNewAccountForm({ ...newAccountForm, name: event.target.value })} /></label>
                <label>Função<input value={newAccountForm.role} onChange={(event) => setNewAccountForm({ ...newAccountForm, role: event.target.value })} /></label>
              </div>
              <div className="adm-fields-2">
                <label>Foto<input type="file" accept="image/*" onChange={(event) => readPhoto(event, (photo) => setNewAccountForm((current) => ({ ...current, photo })))} /></label>
                <label>Criar senha (opcional)<input type="password" value={newAccountForm.password} onChange={(event) => setNewAccountForm({ ...newAccountForm, password: event.target.value })} /></label>
              </div>
              {newAccountForm.photo && <img className="adm-settings-photo" src={newAccountForm.photo} alt="Foto do novo profissional" />}
              <button className="adm-primary">Criar acesso</button>
            </form>
            <p className="adm-eyebrow adm-section-label">Contas</p>
            {accounts.map((account) => (
              <div className="adm-row adm-row-actions" key={account.id}>
                <div className="adm-account-row">{account.photo ? <img src={account.photo} alt={account.name} /> : <span className="adm-account-initial adm-account-initial-small">{account.name.slice(0, 1).toUpperCase()}</span>}<div><strong>{account.name}</strong><small>{account.role}{account.passwordHash ? ' · senha criada' : ' · sem senha'}</small></div></div>
                <div className="adm-actions">
                  {gearMenu(account)}
                </div>
              </div>
            ))}
          </section>
        )}

        {view === 'dashboard' && !isJhulliano && (
          <>
            <div className="adm-metrics">
              <article><span>Recebido no mês</span><strong>{money(dashboard.receivedMonth)}</strong><small>{money(dashboard.receivedTotal)} no total</small></article>
              <article><span>A receber</span><strong>{money(dashboard.pending)}</strong><small>{money(dashboard.overdue)} vencido</small></article>
              <article><span>Clientes</span><strong>{state.clients.length}</strong><small>{state.sessions.length} sessões registradas</small></article>
              <article><span>Próximos atendimentos</span><strong>{upcoming.length}</strong><small>{pendingReminders} acompanhamento(s) pendente(s)</small></article>
            </div>
            <div className="adm-grid-2">
              <section className="adm-panel">
                <div className="adm-panel-head"><div><p className="adm-eyebrow">Mini dash</p><h2>Faturamento recebido</h2></div><strong>{money(dashboard.receivedMonth)}</strong></div>
                <div className="adm-chart">
                  {dashboard.months.map((month) => <div key={month.key}><span>{money(month.value)}</span><i style={{ height: `${Math.max(4, (month.value / dashboard.maxMonth) * 150)}px` }} /><small>{month.label}</small></div>)}
                </div>
              </section>
              <section className="adm-panel">
                <div className="adm-panel-head"><div><p className="adm-eyebrow">Agenda</p><h2>Próximos horários</h2></div><span className="adm-muted">Tudo que está agendado para hoje</span></div>
                {todaySchedule.map((item) => <div className="adm-row" key={item.id}><div><strong>{item.label}</strong><small>{item.detail} (Barbara Liecheski)</small></div><span>{item.time === '99:99' ? 'Sem horário' : item.time}</span></div>)}
                {!todaySchedule.length && <p className="adm-empty">Nenhum agendamento ou retorno para hoje.</p>}
              </section>
            </div>
            {appointmentPanel}
            <section className="adm-panel">
              <div className="adm-panel-head"><div><p className="adm-eyebrow">Serviços da Barbara</p><h2>Procedimentos estéticos</h2></div></div>
              <div className="adm-services">{allServices.map((service) => <article key={service.id}><strong>{service.name}</strong><span>{service.duration} min</span><b>{service.price ? money(service.price) : 'Valor a definir'}</b></article>)}{!allServices.length && <p className="adm-empty">Nenhum procedimento cadastrado.</p>}</div>
            </section>
          </>
        )}

        {view === 'clientes' && (
          <>
            {(!clientForm || !state.clients.some((client) => client.id === clientForm.id)) && (
              <section className="adm-panel">
                <div className="adm-panel-head"><div><p className="adm-eyebrow">Clientes e fichas</p><h2>Sessões · {state.clients.length} cliente(s)</h2></div><button className="adm-primary" onClick={() => setShowNewSession((current) => !current)}>+ Nova Sessão</button></div>
                <div className="adm-toolbar"><input className="adm-search" placeholder="Buscar por nome ou telefone" value={search} onChange={(event) => setSearch(event.target.value)} /><button type="button" className="adm-secondary" onClick={() => setSessionSort((current) => current === 'data-proxima' ? 'data-antiga' : 'data-proxima')}>Por data: {sessionSort === 'data-antiga' ? 'mais antiga' : 'mais próxima'}</button></div>
                {showNewSession && (
                  <form className="adm-form adm-session-form" onSubmit={saveNewSession}>
                    <h3>Nova Sessão</h3>
                    <label>Cliente<select required value={newSessionForm.clientId} onChange={(event) => setNewSessionForm({ ...newSessionForm, clientId: event.target.value, packageId: '' })}><option value="">Selecione</option><option value="__new__">+ Novo cliente (não cadastrado)</option>{state.clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label>
                    {newSessionForm.clientId === '__new__' && <div className="adm-fields-2"><label>Nome do novo cliente<input required value={newSessionForm.newName} onChange={(event) => setNewSessionForm({ ...newSessionForm, newName: event.target.value })} /></label><label>Telefone / WhatsApp<input required type="tel" value={newSessionForm.newPhone} onChange={(event) => setNewSessionForm({ ...newSessionForm, newPhone: event.target.value })} /></label></div>}
                    <div className="adm-fields-2">
                      <label>Procedimento<select value={newSessionForm.serviceId} onChange={(event) => { const serviceId = event.target.value as ServiceId; setNewSessionForm({ ...newSessionForm, serviceId, packagePrice: (findService(serviceId).price ?? 0) * Number(newSessionForm.totalSessions || 1) }); }}>{allServices.map((service) => <option key={service.id} value={service.id}>{service.shortName} · {service.duration} min{service.price ? ` · ${money(service.price)}` : ''}</option>)}</select></label>
                      <label>Data da sessão<input required type="date" value={newSessionForm.date} onChange={(event) => setNewSessionForm({ ...newSessionForm, date: event.target.value })} /></label>
                    </div>
                    <label>Pacote<select value={newSessionForm.packageMode} onChange={(event) => setNewSessionForm({ ...newSessionForm, packageMode: event.target.value })}><option value="none">Sem pacote</option><option value="new">Criar pacote para este cliente</option>{newSessionForm.clientId && newSessionForm.clientId !== '__new__' && <option value="existing">Usar pacote existente do cliente</option>}</select></label>
                    {newSessionForm.packageMode === 'new' && <div className="adm-fields-2"><label>Total de sessões do pacote<input type="number" min="1" value={newSessionForm.totalSessions} onChange={(event) => setNewSessionForm({ ...newSessionForm, totalSessions: Number(event.target.value), packagePrice: (findService(newSessionForm.serviceId).price ?? 0) * Number(event.target.value || 1) })} /></label><label>Valor total do pacote<input type="number" min="0" step="0.01" value={newSessionForm.packagePrice} onChange={(event) => setNewSessionForm({ ...newSessionForm, packagePrice: Number(event.target.value) })} /></label></div>}
                    {newSessionForm.packageMode === 'existing' && <label>Pacote do cliente<select required value={newSessionForm.packageId} onChange={(event) => setNewSessionForm({ ...newSessionForm, packageId: event.target.value })}><option value="">Selecione</option>{state.packages.filter((pack) => pack.clientId === newSessionForm.clientId && pack.usedSessions < pack.totalSessions).map((pack) => <option key={pack.id} value={pack.id}>{findService(pack.serviceId).shortName} · {pack.usedSessions}/{pack.totalSessions} usadas</option>)}</select></label>}
                    <label>Procedimento, evolução e orientações<textarea value={newSessionForm.notes} onChange={(event) => setNewSessionForm({ ...newSessionForm, notes: event.target.value })} /></label>
                    <div className="adm-fields-2"><label>Data do próximo retorno<input type="date" value={newSessionForm.nextReturn} onChange={(event) => setNewSessionForm({ ...newSessionForm, nextReturn: event.target.value })} /></label><label>Horário do retorno<input type="time" value={newSessionForm.nextReturnTime} onChange={(event) => setNewSessionForm({ ...newSessionForm, nextReturnTime: event.target.value })} /></label></div>
                    <button className="adm-primary">Salvar sessão</button>
                  </form>
                )}
                {filteredClients.map((client) => (
                  <div className="adm-row adm-row-actions" key={client.id}>
                    <div><strong>{client.name}</strong><small>{findService(client.serviceId).shortName} · {client.phone}</small><small>{referenceDate(client.id) ? `${referenceDate(client.id) >= today() ? 'Próximo agendamento/retorno' : 'Agendamento/retorno vencido'}: ${formatDate(referenceDate(client.id))}` : 'Sem agendamento ou retorno'}</small></div>
                    <div className="adm-actions">
                      <a href={`/admin/ficha?id=${client.id}`} target="_blank" rel="noreferrer">Abrir ficha</a>
                      <button onClick={() => setClientForm(client)}>Editar</button>
                      <button onClick={() => downloadPdf(client)}>PDF</button>
                      <button onClick={() => deleteClient(client)}>Excluir</button>
                    </div>
                  </div>
                ))}
                {!filteredClients.length && <p className="adm-empty">Nenhum cliente cadastrado.</p>}
              </section>
            )}

            {clientForm && state.clients.some((client) => client.id === clientForm.id) && renderClientForm()}

          </>
        )}

        {view === 'pacotes' && (
          <>
            <section className="adm-panel">
              <div className="adm-panel-head"><div><p className="adm-eyebrow">Cadastros</p><h2>Novo cliente</h2></div>{(!clientForm || state.clients.some((client) => client.id === clientForm.id)) && <button className="adm-primary" onClick={() => setClientForm(newClient(user))}>+ Cadastrar cliente</button>}</div>
              {clientForm && !state.clients.some((client) => client.id === clientForm.id) ? renderClientForm() : <p className="adm-empty">O cadastro e a ficha clínica do cliente ficam aqui. Depois de salvar, ele aparece na aba Sessões.</p>}
            </section>

            <div className="adm-grid-side">
              <form className="adm-panel adm-form" onSubmit={saveProcedure}>
                <p className="adm-eyebrow">Cadastros</p><h2>{procedureForm.id ? 'Editar procedimento' : 'Novo procedimento'}</h2>
                <label>Nome do procedimento<input required value={procedureForm.name ?? ''} onChange={(event) => setProcedureForm({ ...procedureForm, name: event.target.value, shortName: event.target.value })} /></label>
                <div className="adm-fields-2"><label>Duração (min)<input type="number" min="1" value={procedureForm.duration ?? 60} onChange={(event) => setProcedureForm({ ...procedureForm, duration: Number(event.target.value) })} /></label><label>Valor<input type="number" min="0" step="0.01" value={procedureForm.price ?? ''} onChange={(event) => setProcedureForm({ ...procedureForm, price: Number(event.target.value) })} /></label></div>
                <button className="adm-primary">Salvar procedimento</button>
              </form>
              <section className="adm-panel">
                <p className="adm-eyebrow">Procedimentos</p><h2>Procedimentos cadastrados</h2>
                {allServices.map((service) => {
                  const custom = (state.procedures ?? []).some((item) => item.id === service.id);
                  return <div className="adm-row adm-row-actions" key={service.id}><div><strong>{service.name}</strong><small>{service.duration} min · {service.price ? money(service.price) : 'Valor a definir'}</small></div>{custom && <div className="adm-actions"><button onClick={() => setProcedureForm(service)}>Editar</button><button onClick={() => setState((current) => ({ ...current, procedures: current.procedures.filter((item) => item.id !== service.id) }))}>Excluir</button></div>}</div>;
                })}
              </section>
            </div>

          </>
        )}

        {view === 'pagamentos' && (
          <>
            <div className="adm-metrics adm-metrics-3">
              <article><span>Recebido no mês</span><strong>{money(dashboard.receivedMonth)}</strong></article>
              <article><span>Pendente</span><strong>{money(dashboard.pending)}</strong></article>
              <article><span>Vencido</span><strong>{money(dashboard.overdue)}</strong></article>
            </div>
            <div className="adm-grid-side">
              <form className="adm-panel adm-form" onSubmit={savePayment}>
                <p className="adm-eyebrow">Financeiro</p><h2>{paymentForm.id ? 'Editar pagamento' : 'Novo pagamento'}</h2>
                <label>Cliente<select required value={paymentForm.clientId ?? ''} onChange={(event) => setPaymentForm({ ...paymentForm, clientId: event.target.value })}><option value="">Selecione</option><option value="__new__">+ Novo cliente (não cadastrado)</option>{state.clients.map((client) => <option key={client.id} value={client.id}>{client.name}</option>)}</select></label>{paymentForm.clientId === '__new__' && <div className="adm-fields-2"><label>Nome do novo cliente<input required value={paymentNewClient.name} onChange={(event) => setPaymentNewClient({ ...paymentNewClient, name: event.target.value })} /></label><label>Telefone / WhatsApp<input required type="tel" value={paymentNewClient.phone} onChange={(event) => setPaymentNewClient({ ...paymentNewClient, phone: event.target.value })} /></label></div>}
                <label>Serviço<select value={paymentForm.serviceId} onChange={(event) => { const serviceId = event.target.value as ServiceId; setPaymentForm({ ...paymentForm, serviceId, amount: findService(serviceId).price ?? paymentForm.amount, description: findService(serviceId).shortName }); }}>{allServices.map((service) => <option key={service.id} value={service.id}>{service.shortName}</option>)}</select></label>
                <label>Descrição<input value={paymentForm.description ?? ''} onChange={(event) => setPaymentForm({ ...paymentForm, description: event.target.value })} /></label>
                <div className="adm-fields-2"><label>Valor<input required type="number" min="0" step="0.01" value={paymentForm.amount ?? ''} onChange={(event) => setPaymentForm({ ...paymentForm, amount: Number(event.target.value) })} /></label><label>Vencimento<input type="date" value={paymentForm.dueDate ?? today()} onChange={(event) => setPaymentForm({ ...paymentForm, dueDate: event.target.value })} /></label></div>
                <div className="adm-fields-2"><label>Status<select value={paymentForm.status} onChange={(event) => setPaymentForm({ ...paymentForm, status: event.target.value as Payment['status'] })}><option value="pendente">Não pago</option><option value="pago">Pago</option></select></label><label>Forma<select value={paymentForm.method} onChange={(event) => setPaymentForm({ ...paymentForm, method: event.target.value })}><option>Pix</option><option>Cartão de crédito</option><option>Cartão de débito</option><option>Dinheiro</option><option>Transferência</option></select></label></div>
                {paymentForm.status === 'pago' && <label>Data do pagamento<input type="date" value={paymentForm.paidDate || today()} onChange={(event) => setPaymentForm({ ...paymentForm, paidDate: event.target.value })} /></label>}
                <button className="adm-primary">Salvar pagamento</button>
              </form>
              <section className="adm-panel">
                <div className="adm-panel-head"><div><p className="adm-eyebrow">Recebimentos</p><h2>Pagamentos</h2></div></div>
                <div className="adm-toolbar"><input className="adm-search" placeholder="Pesquisar por nome do cliente" value={paymentSearch} onChange={(event) => setPaymentSearch(event.target.value)} /><button type="button" className="adm-secondary" onClick={() => setPaymentSort((current) => current === 'data-proxima' ? 'data-antiga' : 'data-proxima')}>Por data: {paymentSort === 'data-antiga' ? 'mais antiga' : 'mais próxima'}</button><select value={paymentSort.startsWith('data-') ? '' : paymentSort} onChange={(event) => setPaymentSort(event.target.value)} aria-label="Outras ordenações dos recebimentos"><option value="">Outras ordenações</option><option value="valor-desc">Maior valor</option><option value="valor-asc">Menor valor</option><option value="az">Nome A-Z</option><option value="za">Nome Z-A</option></select></div>
                <div className="adm-filters">{([['todos', 'Todos'], ['pago', 'Pagos'], ['pendente', 'Não pagos'], ['vencido', 'Vencidos']] as const).map(([id, label]) => <button key={id} className={paymentFilter === id ? 'active' : ''} onClick={() => setPaymentFilter(id)}>{label}</button>)}</div>
                {filteredPayments.map((payment) => {
                  const overdue = payment.status === 'pendente' && payment.dueDate < today();
                  return <div className="adm-row adm-row-actions" key={payment.id}><div><strong>{clientName(payment.clientId)} · {money(payment.amount)}</strong><small>{payment.description} · {payment.method}</small><small className={overdue ? 'adm-danger' : ''}>{payment.status === 'pago' ? `Pago em ${formatDate(payment.paidDate)}` : `${overdue ? 'Vencido' : 'Vence'} em ${formatDate(payment.dueDate)}`}</small></div><div className="adm-actions">{payment.status === 'pendente' && <button onClick={() => setState((current) => ({ ...current, payments: current.payments.map((item) => item.id === payment.id ? { ...item, status: 'pago', paidDate: today() } : item) }))}>Marcar pago</button>}<button onClick={() => setPaymentForm(payment)}>Editar</button><button onClick={() => setState((current) => ({ ...current, payments: current.payments.filter((item) => item.id !== payment.id) }))}>Excluir</button></div></div>;
                })}
                {!filteredPayments.length && <p className="adm-empty">Nenhum pagamento neste filtro.</p>}
              </section>
            </div>
          </>
        )}

        {view === 'acompanhamento' && (
          <section className="adm-panel">
            <p className="adm-eyebrow">Relacionamento · 7 dias</p><h2>Acompanhamento</h2>
            <p className="adm-muted">Após enviar a mensagem, confirme o contato para iniciar um novo ciclo de sete dias.</p>
            <div className="adm-toolbar"><input className="adm-search" placeholder="Pesquisar por nome do cliente" value={followSearch} onChange={(event) => setFollowSearch(event.target.value)} /><button type="button" className="adm-secondary" onClick={() => setFollowSort((current) => current === 'data-proxima' ? 'data-antiga' : 'data-proxima')}>Por data: {followSort === 'data-antiga' ? 'mais antiga' : 'mais próxima'}</button><select value={followSort.startsWith('data-') ? '' : followSort} onChange={(event) => setFollowSort(event.target.value)} aria-label="Outras ordenações do acompanhamento"><option value="">Outras ordenações</option><option value="sessoes-desc">Mais sessões no pacote</option><option value="sessoes-asc">Menos sessões no pacote</option><option value="restantes-asc">Menos sessões restantes</option><option value="restantes-desc">Mais sessões restantes</option><option value="az">Nome A-Z</option><option value="za">Nome Z-A</option></select></div>

            <p className="adm-eyebrow adm-section-label">Mensagens por pacote</p>
            {followPackages.map((pack) => {
              const client = state.clients.find((item) => item.id === pack.clientId);
              if (!client) return null;
              const service = findService(pack.serviceId);
              const remaining = Math.max(0, pack.totalSessions - pack.usedSessions);
              const candidates = [
                ...state.appointments.filter((item) => item.clientId === client.id && item.serviceId === pack.serviceId && item.status === 'agendado').map((item) => ({ date: item.date, time: item.time, appointment: item })),
                ...state.sessions.filter((session) => session.clientId === client.id && session.serviceId === pack.serviceId && session.nextReturn).map((session) => ({ date: session.nextReturn, time: session.nextReturnTime || '', appointment: undefined })),
                ...(client.returnDate && client.serviceId === pack.serviceId ? [{ date: client.returnDate, time: client.returnTime || '', appointment: undefined }] : []),
              ].sort((a, b) => `${a.date}${a.time || '99:99'}`.localeCompare(`${b.date}${b.time || '99:99'}`));
              const selectedCandidate = candidates.find((item) => item.date >= today()) ?? candidates[candidates.length - 1];
              const nextAppointment = selectedCandidate?.appointment && selectedCandidate.date >= today() ? selectedCandidate.appointment : undefined;
              const returnTime = selectedCandidate?.time || '';
              const returnDate = selectedCandidate?.date || '';
              const days = returnDate ? daysBetween(today(), returnDate) : null;
              const firstName = client.name.split(' ')[0];
              let messageText = '';
              let statusText = '';
              if (nextAppointment && days === 0) {
                messageText = `Olá, ${firstName}! Tudo bem? Sua sessão de ${service.shortName} é hoje às ${nextAppointment.time} na StuJhu. Você ainda tem ${remaining} sessão(ões) no seu pacote. Podemos confirmar sua presença?`;
                statusText = `Sessão hoje às ${nextAppointment.time}`;
              } else if (nextAppointment && days !== null && days > 0) {
                messageText = `Olá, ${firstName}! Tudo bem? Faltam ${days} dia(s) para sua próxima sessão de ${service.shortName}, no dia ${formatDate(nextAppointment.date)} às ${nextAppointment.time}, na StuJhu. Você ainda tem ${remaining} sessão(ões) no seu pacote. Como você está se sentindo desde o último atendimento?`;
                statusText = `Faltam ${days} dia(s) · ${formatDate(nextAppointment.date)} às ${nextAppointment.time}`;
              } else if (returnDate && days === 0) {
                messageText = `Olá, ${firstName}! Tudo bem? Seu retorno de ${service.shortName} é hoje${returnTime ? ` às ${returnTime}` : ''} na StuJhu. Você ainda tem ${remaining} sessão(ões) no seu pacote. Podemos confirmar o melhor horário para você?`;
                statusText = `Retorno hoje${returnTime ? ` às ${returnTime}` : ''}`;
              } else if (returnDate && days !== null && days > 0) {
                messageText = `Olá, ${firstName}! Tudo bem? Faltam ${days} dia(s) para seu próximo retorno de ${service.shortName}, previsto para ${formatDate(returnDate)}${returnTime ? ` às ${returnTime}` : ''}. Você ainda tem ${remaining} sessão(ões) no seu pacote. Como você está se sentindo desde o último atendimento?`;
                statusText = `Faltam ${days} dia(s) para o retorno · ${formatDate(returnDate)}${returnTime ? ` às ${returnTime}` : ''}`;
              } else if (returnDate && days !== null && days < 0) {
                messageText = `Olá, ${firstName}! Tudo bem? Seu retorno de ${service.shortName} estava previsto para ${formatDate(returnDate)}${returnTime ? ` às ${returnTime}` : ''}. Você ainda tem ${remaining} sessão(ões) no seu pacote. Quer que a gente remarque para um novo dia?`;
                statusText = `Retorno previsto para ${formatDate(returnDate)}`;
              } else {
                messageText = `Olá, ${firstName}! Tudo bem? Como você está se sentindo desde o último atendimento de ${service.shortName}? Você ainda tem ${remaining} sessão(ões) no seu pacote. Quer agendar seu próximo retorno?`;
                statusText = 'Sem retorno agendado';
              }
              const phone = client.phone.replace(/\D/g, '');
              const whatsappPhone = phone.length === 10 || phone.length === 11 ? `55${phone}` : phone;
              return (
                <div className="adm-row adm-row-actions" key={pack.id}>
                  <div>
                    <strong>{client.name} · {service.shortName}</strong>
                    <small>{pack.usedSessions}/{pack.totalSessions} sessões usadas · {remaining} restante(s)</small>
                    <small>{statusText}</small>
                    <small>{client.contactConsent ? messageText : 'Contato não autorizado na ficha.'}</small>
                  </div>
                  {client.contactConsent && <div className="adm-actions"><a href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(messageText)}`} target="_blank" rel="noreferrer">Enviar WhatsApp</a></div>}
                </div>
              );
            })}
            {!followPackages.length && <p className="adm-empty">Nenhum pacote encontrado.</p>}
            <p className="adm-eyebrow adm-section-label">Acompanhamento geral · 7 dias</p>
            {followReminders.map(({ client, due }) => {
              const pending = client.contactConsent && due <= today();
              const phone = client.phone.replace(/\D/g, '');
              const whatsappPhone = phone.length === 10 || phone.length === 11 ? `55${phone}` : phone;
              const message = encodeURIComponent(`Olá, ${client.name.split(' ')[0]}! Tudo bem? Aqui é do StuJhu. Gostaríamos de saber como você está desde o último atendimento e como tem sido sua evolução. Podemos ajudar em algo?`);
              const clientReferenceDate = referenceDate(client.id); return <div className="adm-row adm-row-actions" key={client.id}><div><strong>{client.name}</strong><small>{findService(client.serviceId).shortName}</small><small>{clientReferenceDate ? `${clientReferenceDate >= today() ? 'Próximo agendamento/retorno' : 'Agendamento/retorno vencido'}: ${formatDate(clientReferenceDate)}` : 'Sem agendamento ou retorno'}</small><small>{!client.contactConsent ? 'Contato não autorizado' : pending ? `Contato pendente desde ${formatDate(due)}` : `Próximo contato: ${formatDate(due)}`}</small><small>Último contato: {client.lastContact ? formatDate(client.lastContact) : 'Não registrado'} · Retorno: {formatDate(client.returnDate)}</small></div>{client.contactConsent && <div className="adm-actions"><a href={`https://wa.me/${whatsappPhone}?text=${message}`} target="_blank" rel="noreferrer">Abrir WhatsApp</a><button onClick={() => { if (window.confirm('Confirma que a mensagem foi enviada?')) setState((current) => ({ ...current, clients: current.clients.map((item) => item.id === client.id ? { ...item, lastContact: today() } : item) })); }}>Confirmar envio</button></div>}</div>;
            })}
            {!followReminders.length && <p className="adm-empty">Nenhum cliente encontrado.</p>}
          </section>
        )}
      </section>
    </main>
  );
}
