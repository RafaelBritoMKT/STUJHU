export type ServiceId = string;
export type UserName = 'Barbara Liecheski' | 'Jhulliano';
export type AppointmentStatus = 'agendado' | 'concluido' | 'cancelado';
export type PaymentStatus = 'pago' | 'pendente';

export interface Service {
  id: ServiceId;
  name: string;
  shortName: string;
  duration: number;
  price: number | null;
}

export interface Client {
  id: string;
  name: string;
  birthDate: string;
  phone: string;
  email: string;
  serviceId: ServiceId;
  symptoms: string;
  painLevel: string;
  extra: string;
  objective: string;
  health: string;
  assessment: string;
  initialPhoto: string;
  photoConsent: boolean;
  contactConsent: boolean;
  evaluationDate: string;
  returnDays: string;
  returnDate: string;
  returnTime: string;
  lastContact: string;
  createdAt: string;
  updatedAt: string;
  createdBy: UserName;
}

export interface Session {
  id: string;
  clientId: string;
  date: string;
  serviceId: ServiceId;
  notes: string;
  beforePhoto: string;
  afterPhoto: string;
  nextReturn: string;
  nextReturnTime: string;
  createdBy: UserName;
}

export interface Appointment {
  id: string;
  clientId: string;
  serviceId: ServiceId;
  date: string;
  time: string;
  status: AppointmentStatus;
  kind: 'agendamento' | 'retorno';
  notes: string;
  paymentId: string;
  createdBy: UserName;
}

export interface ClientPackage {
  id: string;
  clientId: string;
  serviceId: ServiceId;
  totalSessions: number;
  usedSessions: number;
  price: number;
  startsAt: string;
  expiresAt: string;
  notes: string;
  createdBy: UserName;
}

export interface Payment {
  id: string;
  clientId: string;
  serviceId: ServiceId;
  description: string;
  amount: number;
  dueDate: string;
  paidDate: string;
  method: string;
  status: PaymentStatus;
  packageId: string;
  appointmentId: string;
  createdBy: UserName;
}

export interface AdminState {
  procedures: Service[];
  clients: Client[];
  sessions: Session[];
  appointments: Appointment[];
  packages: ClientPackage[];
  payments: Payment[];
}

export const emptyState: AdminState = {
  procedures: [],
  clients: [],
  sessions: [],
  appointments: [],
  packages: [],
  payments: [],
};

export const services: Service[] = [
  {
    id: 'massagem',
    name: 'Massagem para Alívio de Tensões | Cabeça, Pescoço e Costas',
    shortName: 'Massagem para Alívio de Tensões',
    duration: 90,
    price: 130,
  },
  {
    id: 'limpeza-costas',
    name: 'Protocolo Limpeza de Pele - Costas',
    shortName: 'Limpeza de Pele - Costas',
    duration: 120,
    price: 200,
  },
  {
    id: 'limpeza-rosto',
    name: 'Protocolo Limpeza de Pele - Rosto',
    shortName: 'Limpeza de Pele - Rosto',
    duration: 120,
    price: 150,
  },
  {
    id: 'combinado',
    name: 'Protocolos Estéticos Combinados | Limpeza de Pele - Rosto e Costas',
    shortName: 'Limpeza de Pele - Rosto e Costas',
    duration: 180,
    price: 320,
  },
];

export const serviceById = (id: ServiceId) => services.find((service) => service.id === id) ?? services[0];
