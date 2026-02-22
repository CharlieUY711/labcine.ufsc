/* =====================================================
   Sistema de Préstamo Audiovisual
   Notificaciones — Mail + WhatsApp con adaptadores
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  Bell, Mail, MessageCircle, Settings, CheckCircle2, Clock,
  AlertCircle, Search, Filter,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

type CanalNotificacion = 'mail' | 'whatsapp' | 'ambos';
type EstadoNotificacion = 'enviada' | 'pendiente' | 'fallida';
type TipoEvento = 'ingreso-pedido' | 'recordatorio' | 'vencimiento' | 'aprobado' | 'rechazado' | 'devolucion';

interface Notificacion {
  id: string;
  evento: TipoEvento;
  destinatario: { id: string; nombre: string; email: string; whatsapp?: string };
  canal: CanalNotificacion;
  estado: EstadoNotificacion;
  fechaEnvio: string;
  fechaCreacion: string;
  contenido: string;
  pedidoNumero?: string;
}

/* ── Mock data ─────────────────────────────────────── */
const NOTIFICACIONES_MOCK: Notificacion[] = [
  {
    id: 'n1',
    evento: 'ingreso-pedido',
    destinatario: { id: 'u1', nombre: 'Coordinador', email: 'coord@example.com', whatsapp: '+5491123456789' },
    canal: 'ambos',
    estado: 'enviada',
    fechaEnvio: '2025-01-20T10:05:00',
    fechaCreacion: '2025-01-20T10:00:00',
    contenido: 'Nuevo pedido PED-2025-001 requiere aprobación',
    pedidoNumero: 'PED-2025-001',
  },
  {
    id: 'n2',
    evento: 'recordatorio',
    destinatario: { id: 'u1', nombre: 'Coordinador', email: 'coord@example.com' },
    canal: 'mail',
    estado: 'enviada',
    fechaEnvio: '2025-01-20T14:00:00',
    fechaCreacion: '2025-01-20T14:00:00',
    contenido: 'Recordatorio: Pedido PED-2025-001 pendiente de aprobación (24h restantes)',
    pedidoNumero: 'PED-2025-001',
  },
  {
    id: 'n3',
    evento: 'aprobado',
    destinatario: { id: 'u2', nombre: 'Juan Pérez', email: 'juan@example.com', whatsapp: '+5491123456790' },
    canal: 'whatsapp',
    estado: 'enviada',
    fechaEnvio: '2025-01-21T09:30:00',
    fechaCreacion: '2025-01-21T09:30:00',
    contenido: 'Tu pedido PED-2025-001 ha sido aprobado. Entrega: 25/01/2025',
    pedidoNumero: 'PED-2025-001',
  },
];

const getEventoLabel = (evento: TipoEvento) => {
  const labels: Record<TipoEvento, string> = {
    'ingreso-pedido': 'Ingreso de Pedido',
    'recordatorio': 'Recordatorio',
    'vencimiento': 'Vencimiento',
    'aprobado': 'Pedido Aprobado',
    'rechazado': 'Pedido Rechazado',
    'devolucion': 'Recordatorio Devolución',
  };
  return labels[evento];
};

const getEventoColor = (evento: TipoEvento) => {
  const colors: Record<TipoEvento, string> = {
    'ingreso-pedido': '#3B82F6',
    'recordatorio': '#F59E0B',
    'vencimiento': '#E53E3E',
    'aprobado': '#00B87A',
    'rechazado': '#E53E3E',
    'devolucion': '#F59E0B',
  };
  return colors[evento];
};

export function NotificacionesPrestamoView({ onNavigate }: Props) {
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(NOTIFICACIONES_MOCK);
  const [filtroCanal, setFiltroCanal] = useState<CanalNotificacion | 'todos'>('todos');
  const [filtroEstado, setFiltroEstado] = useState<EstadoNotificacion | 'todos'>('todos');
  const [busqueda, setBusqueda] = useState('');

  const notificacionesFiltradas = notificaciones.filter(n => {
    const matchCanal = filtroCanal === 'todos' || n.canal === filtroCanal;
    const matchEstado = filtroEstado === 'todos' || n.estado === filtroEstado;
    const matchBusqueda = busqueda === '' ||
      n.destinatario.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      n.pedidoNumero?.toLowerCase().includes(busqueda.toLowerCase()) ||
      n.contenido.toLowerCase().includes(busqueda.toLowerCase());
    return matchCanal && matchEstado && matchBusqueda;
  });

  const getEstadoIcon = (estado: EstadoNotificacion) => {
    switch (estado) {
      case 'enviada': return CheckCircle2;
      case 'pendiente': return Clock;
      case 'fallida': return AlertCircle;
    }
  };

  const getEstadoColor = (estado: EstadoNotificacion) => {
    switch (estado) {
      case 'enviada': return '#00B87A';
      case 'pendiente': return '#F59E0B';
      case 'fallida': return '#E53E3E';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Sistema de Notificaciones"
        subtitle="Mail + WhatsApp con adaptadores intercambiables"
        icon={Bell}
        actions={[
          {
            label: 'Configurar Adaptadores',
            onClick: () => {/* TODO: Modal configuración */},
            primary: false,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* ── Filtros ── */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
            <input
              type="text"
              placeholder="Buscar notificaciones..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 40px',
                border: '1px solid #E0E0EE',
                borderRadius: '8px',
                fontSize: '14px',
              }}
            />
          </div>
          <select
            value={filtroCanal}
            onChange={(e) => setFiltroCanal(e.target.value as any)}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="todos">Todos los canales</option>
            <option value="mail">Solo Mail</option>
            <option value="whatsapp">Solo WhatsApp</option>
            <option value="ambos">Ambos</option>
          </select>
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as any)}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="todos">Todos los estados</option>
            <option value="enviada">Enviada</option>
            <option value="pendiente">Pendiente</option>
            <option value="fallida">Fallida</option>
          </select>
        </div>

        {/* ── Lista de Notificaciones ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notificacionesFiltradas.map(notif => {
            const eventoColor = getEventoColor(notif.evento);
            const EstadoIcon = getEstadoIcon(notif.estado);
            const estadoColor = getEstadoColor(notif.estado);

            return (
              <div
                key={notif.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  border: '1px solid #E0E0EE',
                }}
              >
                <div style={{ display: 'flex', gap: '16px' }}>
                  {/* Icono de Canal */}
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '8px',
                    backgroundColor: notif.canal === 'mail' ? '#3B82F615' : notif.canal === 'whatsapp' ? '#25D36615' : '#00E6FF15',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {notif.canal === 'mail' ? (
                      <Mail size={20} style={{ color: '#3B82F6' }} />
                    ) : notif.canal === 'whatsapp' ? (
                      <MessageCircle size={20} style={{ color: '#25D366' }} />
                    ) : (
                      <>
                        <Mail size={16} style={{ color: '#3B82F6', marginRight: '2px' }} />
                        <MessageCircle size={16} style={{ color: '#25D366' }} />
                      </>
                    )}
                  </div>

                  {/* Contenido */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{
                        padding: '4px 10px',
                        backgroundColor: `${eventoColor}15`,
                        color: eventoColor,
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}>
                        {getEventoLabel(notif.evento)}
                      </span>
                      <EstadoIcon size={16} style={{ color: estadoColor }} />
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {new Date(notif.fechaEnvio).toLocaleString()}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0', fontSize: '14px', color: '#111118', fontWeight: 500 }}>
                      {notif.contenido}
                    </p>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '13px', color: '#6B7280' }}>
                      <span><strong>Destinatario:</strong> {notif.destinatario.nombre}</span>
                      {notif.pedidoNumero && (
                        <span><strong>Pedido:</strong> {notif.pedidoNumero}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
