/* =====================================================
   Dashboard de Usuario — Sistema de Préstamo Audiovisual
   Vista para Usuario Solicitante
   ===================================================== */
import React, { useState } from 'react';
import {
  Package, ShoppingCart, Calendar, Clock, CheckCircle, AlertTriangle,
  FileText, Bell, TrendingUp, ArrowRight, Plus, Eye,
} from 'lucide-react';
import { useI18n } from '../../../utils/i18n/context';
import { useNavigate } from 'react-router';

const RED_BLOOD = '#8B0000';

interface PedidoUsuario {
  id: string;
  proyecto: string;
  estado: 'borrador' | 'enviado' | 'en-evaluacion' | 'aprobado' | 'en-prestamo' | 'devuelto' | 'rechazado';
  fechaNecesidad: string;
  fechaDevolucion: string;
  equipos: { nombre: string; cantidad: number }[];
  cardinal: number;
}

interface ProyectoHabilitado {
  id: string;
  nombre: string;
  cardinal: number;
  plazoMaximo: number; // días
}

const PEDIDOS_MOCK: PedidoUsuario[] = [
  {
    id: 'PED-2025-042',
    proyecto: 'Documental Institucional',
    estado: 'en-prestamo',
    fechaNecesidad: '2025-01-20',
    fechaDevolucion: '2025-01-27',
    equipos: [
      { nombre: 'Cámara Sony FX3', cantidad: 1 },
      { nombre: 'Micrófono Rode NTG5', cantidad: 1 },
      { nombre: 'Trípode Manfrotto', cantidad: 1 },
    ],
    cardinal: 1,
  },
  {
    id: 'PED-2025-043',
    proyecto: 'Cortometraje Estudiantil',
    estado: 'aprobado',
    fechaNecesidad: '2025-01-25',
    fechaDevolucion: '2025-02-01',
    equipos: [
      { nombre: 'Cámara Canon EOS R5', cantidad: 1 },
      { nombre: 'Grabadora Zoom H6', cantidad: 1 },
    ],
    cardinal: 2,
  },
  {
    id: 'PED-2025-044',
    proyecto: 'Evento de Graduación',
    estado: 'en-evaluacion',
    fechaNecesidad: '2025-02-05',
    fechaDevolucion: '2025-02-07',
    equipos: [
      { nombre: 'Cámara Sony FX3', cantidad: 2 },
      { nombre: 'Monitor Atomos Ninja', cantidad: 1 },
    ],
    cardinal: 3,
  },
];

const PROYECTOS_HABILITADOS: ProyectoHabilitado[] = [
  { id: 'p1', nombre: 'Documental Institucional', cardinal: 1, plazoMaximo: 14 },
  { id: 'p2', nombre: 'Cortometraje Estudiantil', cardinal: 2, plazoMaximo: 10 },
  { id: 'p3', nombre: 'Evento de Graduación', cardinal: 3, plazoMaximo: 3 },
  { id: 'p4', nombre: 'Serie Web Institucional', cardinal: 4, plazoMaximo: 7 },
];

const ESTADO_CONFIG: Record<PedidoUsuario['estado'], { label: string; color: string; bg: string; icon: React.ElementType }> = {
  borrador: { label: 'Borrador', color: '#6B7280', bg: '#F3F4F6', icon: FileText },
  enviado: { label: 'Enviado', color: '#3B82F6', bg: '#EFF6FF', icon: Package },
  'en-evaluacion': { label: 'En Evaluación', color: '#F59E0B', bg: '#FFFBEB', icon: Clock },
  aprobado: { label: 'Aprobado', color: '#00B87A', bg: '#F0FDF4', icon: CheckCircle },
  'en-prestamo': { label: 'En Préstamo', color: '#8B0000', bg: '#FFF4F0', icon: ShoppingCart },
  devuelto: { label: 'Devuelto', color: '#10B981', bg: '#F0FDF4', icon: CheckCircle },
  rechazado: { label: 'Rechazado', color: '#E53E3E', bg: '#FEF2F2', icon: AlertTriangle },
};

export function UserDashboardPrestamoView() {
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const [pedidos] = useState<PedidoUsuario[]>(PEDIDOS_MOCK);
  const [proyectos] = useState<ProyectoHabilitado[]>(PROYECTOS_HABILITADOS);

  const pedidosActivos = pedidos.filter(p => ['en-evaluacion', 'aprobado', 'en-prestamo'].includes(p.estado));
  const proximasDevoluciones = pedidos.filter(p => p.estado === 'en-prestamo').sort((a, b) => 
    new Date(a.fechaDevolucion).getTime() - new Date(b.fechaDevolucion).getTime()
  );

  const kpis = [
    {
      label: language === 'es' ? 'Pedidos Activos' : 'Pedidos Ativos',
      value: pedidosActivos.length.toString(),
      icon: ShoppingCart,
      color: RED_BLOOD,
      bg: '#8B000015',
    },
    {
      label: language === 'es' ? 'En Evaluación' : 'Em Avaliação',
      value: pedidos.filter(p => p.estado === 'en-evaluacion').length.toString(),
      icon: Clock,
      color: '#F59E0B',
      bg: '#F59E0B15',
    },
    {
      label: language === 'es' ? 'En Préstamo' : 'Em Empréstimo',
      value: pedidos.filter(p => p.estado === 'en-prestamo').length.toString(),
      icon: Package,
      color: '#00B87A',
      bg: '#00B87A15',
    },
    {
      label: language === 'es' ? 'Próximas Devoluciones' : 'Próximas Devoluções',
      value: proximasDevoluciones.length.toString(),
      icon: Calendar,
      color: '#3B82F6',
      bg: '#3B82F615',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#F8F9FA', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif' }}>
      {/* ── Header ── */}
      <header style={{
        backgroundColor: RED_BLOOD,
        color: '#fff',
        padding: '18px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'inline-flex', flexDirection: 'column' }}>
            <span style={{
              color: '#fff',
              fontWeight: '700',
              fontSize: '1.8rem',
              lineHeight: 1,
            }}>
              LabCine.UFSC
            </span>
            <p style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '0.7rem',
              margin: '0',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              fontWeight: '500',
              lineHeight: 1,
            }}>
              {language === 'es' ? 'Mi Dashboard' : 'Meu Painel'}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.4)',
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: '#FFFFFF',
              fontSize: '0.85rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
          >
            {language === 'es' ? 'Ir a Home' : 'Ir para Home'}
          </button>
        </div>
      </header>

      {/* ── Contenido Principal ── */}
      <div style={{ flex: 1, padding: '28px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        {/* ── KPIs ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #E5E7EB',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: kpi.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={20} color={kpi.color} />
                  </div>
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '700', color: '#111827', marginBottom: '4px' }}>
                  {kpi.value}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: '500' }}>
                  {kpi.label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
          {/* ── Mis Pedidos Activos ── */}
          <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>
                {language === 'es' ? 'Mis Pedidos Activos' : 'Meus Pedidos Ativos'}
              </h2>
              <button
                onClick={() => navigate('/admin')}
                style={{
                  padding: '6px 14px',
                  backgroundColor: RED_BLOOD,
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Plus size={14} />
                {language === 'es' ? 'Nuevo Pedido' : 'Novo Pedido'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {pedidosActivos.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
                  <ShoppingCart size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    {language === 'es' ? 'No tienes pedidos activos' : 'Você não tem pedidos ativos'}
                  </p>
                </div>
              ) : (
                pedidosActivos.map(pedido => {
                  const estadoConfig = ESTADO_CONFIG[pedido.estado];
                  const EstadoIcon = estadoConfig.icon;
                  const fechaDev = new Date(pedido.fechaDevolucion);
                  const hoy = new Date();
                  const diasRestantes = Math.ceil((fechaDev.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));

                  return (
                    <div
                      key={pedido.id}
                      style={{
                        padding: '16px',
                        backgroundColor: '#F7F7FC',
                        borderRadius: '10px',
                        border: '1px solid #E0E0EE',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111118' }}>
                              {pedido.id}
                            </span>
                            <span style={{
                              padding: '2px 8px',
                              backgroundColor: pedido.cardinal === 1 ? RED_BLOOD : '#00E6FF',
                              color: 'white',
                              borderRadius: '4px',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                            }}>
                              #{pedido.cardinal}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#3A3A52', marginBottom: '4px' }}>
                            {pedido.proyecto}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>
                            {language === 'es' ? 'Equipos' : 'Equipamentos'}: {pedido.equipos.length}
                          </div>
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 12px',
                          backgroundColor: `${estadoConfig.color}15`,
                          color: estadoConfig.color,
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                        }}>
                          <EstadoIcon size={14} />
                          {estadoConfig.label}
                        </div>
                      </div>
                      {pedido.estado === 'en-prestamo' && (
                        <div style={{
                          marginTop: '12px',
                          padding: '10px',
                          backgroundColor: diasRestantes <= 2 ? '#F59E0B15' : '#00B87A15',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          color: diasRestantes <= 2 ? '#F59E0B' : '#00B87A',
                          fontWeight: 600,
                        }}>
                          {language === 'es' 
                            ? `Devolución: ${fechaDev.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} (${diasRestantes} día${diasRestantes !== 1 ? 's' : ''} restante${diasRestantes !== 1 ? 's' : ''})`
                            : `Devolução: ${fechaDev.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })} (${diasRestantes} dia${diasRestantes !== 1 ? 's' : ''} restante${diasRestantes !== 1 ? 's' : ''})`
                          }
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ── Mis Proyectos Habilitados ── */}
          <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>
              {language === 'es' ? 'Mis Proyectos Habilitados' : 'Meus Projetos Habilitados'}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {proyectos.map(proyecto => (
                <div
                  key={proyecto.id}
                  style={{
                    padding: '16px',
                    backgroundColor: '#F7F7FC',
                    borderRadius: '10px',
                    border: '1px solid #E0E0EE',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#111118' }}>
                          {proyecto.nombre}
                        </span>
                        <span style={{
                          padding: '2px 8px',
                          backgroundColor: proyecto.cardinal === 1 ? RED_BLOOD : '#00E6FF',
                          color: 'white',
                          borderRadius: '4px',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                        }}>
                          #{proyecto.cardinal}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>
                        {language === 'es' 
                          ? `Plazo máximo: ${proyecto.plazoMaximo} días`
                          : `Prazo máximo: ${proyecto.plazoMaximo} dias`
                        }
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Calendario Personal ── */}
        <div style={{ backgroundColor: 'white', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
          <h2 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', fontWeight: '700', color: '#111827' }}>
            {language === 'es' ? 'Calendario Personal' : 'Calendário Pessoal'}
          </h2>
          <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
            <Calendar size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <p style={{ margin: 0, fontSize: '0.85rem' }}>
              {language === 'es' ? 'Vista de calendario próximamente' : 'Vista de calendário em breve'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
