import type { Metadata } from 'next';
import AdminApp from '@/components/admin/AdminApp';
import './admin.css';

export const metadata: Metadata = {
  title: 'Admin | StuJhu Estética',
  description: 'Área interna de gestão da estética StuJhu.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
