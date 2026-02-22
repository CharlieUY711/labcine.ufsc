/* =====================================================
   Sistema de Préstamo Audiovisual
   Pedidos — Flujo completo de solicitud a devolución
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  ShoppingCart, Plus, Eye, CheckCircle2, XCircle, Clock,
  AlertCircle, Calendar, User, Package, ChevronRight,
  FileText, QrCode, Truck, RotateCcw, Hourglass, ExternalLink,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

type EstadoPedido = 
  | 'borrador'
  | 'enviado'
  | 'en-evaluacion'
  | 'aprobado'
  | 'en-prestamo'
  | 'devuelto'
  | 'cerrado'
  | 'rechazado'
  | 'cancelado'
  | 'vencido-pendiente';

interface Pedido {
  id: string;
  numero: string;
  proyecto: { id: string; nombre: string; cardinal: number };
  usuario: { id: string; nombre: string; email: string };
  kits: Array<{ id: string; nombre: string; articulos: number }>;
  fechaInicio: string;
  fechaFin: string;
  estado: EstadoPedido;
  fechaEvaluacion?: string;
  horasRestantes?: number; // Para estado "en-evaluacion"
  motivoRechazo?: string;
  createdAt: string;
}

/* ── Mock data ─────────────────────────────────────── */
const PEDIDOS_MOCK: Pedido[] = [
  {
    id: '1',
    numero: 'PED-2025-001',
    proyecto: { id: '1', nombre: 'Producción Documental', cardinal: 1 },
    usuario: { id: '1', nombre: 'Juan Pérez', email: 'juan@example.com' },
    kits: [
      { id: '1', nombre: 'Kit Cámara Básico', articulos: 3 },
      { id: '2', nombre: 'Kit Audio', articulos: 2 },
    ],
    fechaInicio: '2025-01-25',
    fechaFin: '2025-02-08',
    estado: 'en-evaluacion',
    fechaEvaluacion: '2025-01-20T10:00:00',
    horasRestantes: 24,
    createdAt: '2025-01-20T10:00:00',
  },
  {
    id: '2',
    numero: 'PED-2025-002',
    proyecto: { id: '2', nombre: 'Eventos Institucionales', cardinal: 2 },
    usuario: { id: '2', nombre: 'María González', email: 'maria@example.com' },
    kits: [{ id: '3', nombre: 'Kit Streaming', articulos: 5 }],
    fechaInicio: '2025-01-22',
    fechaFin: '2025-01-29',
    estado: 'aprobado',
    createdAt: '2025-01-18T14:30:00',
  },
  {
    id: '3',
    numero: 'PED-2025-003',
    proyecto: { id: '3', nombre: 'Clases y Talleres', cardinal: 3 },
    usuario: { id: '3', nombre: 'Carlos Ruiz', email: 'carlos@example.com' },
    kits: [{ id: '1', nombre: 'Kit Cámara Básico', articulos: 3 }],
    fechaInicio: '2025-01-21',
    fechaFin: '2025-01-24',
    estado: 'en-prestamo',
    createdAt: '2025-01-15T09:00:00',
  },
];

const ESTADO_CONFIG: Record<EstadoPedido, { label: string; color: string; icon: any }> = {
  'borrador': { label: 'Borrador', color: '#6B7280', icon: FileText },
  'enviado': { label: 'Enviado', color: '#00E6FF', icon: Package },
  'en-evaluacion': { label: 'En Evaluación', color: '#F59E0B', icon: Clock },
  'aprobado': { label: 'Aprobado', color: '#00B87A', icon: CheckCircle2 },
  'en-prestamo': { label: 'En Préstamo', color: '#3B82F6', icon: Truck },
  'devuelto': { label: 'Devuelto', color: '#00B87A', icon: RotateCcw },
  'cerrado': { label: 'Cerrado', color: '#6B7280', icon: CheckCircle2 },
  'rechazado': { label: 'Rechazado', color: '#E53E3E', icon: XCircle },
  'cancelado': { label: 'Cancelado', color: '#6B7280', icon: XCircle },
  'vencido-pendiente': { label: 'Vencido — Pendiente', color: '#E53E3E', icon: AlertCircle },
};

const RED_BLOOD = '#8B0000';

const PEDIDOS_ESPERANDO_DEVOLUCION = [
  {
    id: 'PED-2025-045',
    usuario: 'María González',
    proyecto: 'Documental Institucional',
    cardinal: 1,
    fechaNecesidad: '2025-01-25',
    equiposEsperados: [
      { nombre: 'Cámara Sony FX3', numeroSerie: 'FX3-012', fechaDevolucion: '2025-01-24', pedidoOrigen: 'PED-2025-038' },
      { nombre: 'Micrófono Rode NTG5', numeroSerie: 'NTG5-008', fechaDevolucion: '2025-01-24', pedidoOrigen: 'PED-2025-039' },
    ],
    estado: 'Aprobado - Esperando devolución',
  },
  {
    id: 'PED-2025-046',
    usuario: 'Juan Pérez',
    proyecto: 'Cortometraje Estudiantil',
    cardinal: 2,
    fechaNecesidad: '2025-01-26',
    equiposEsperados: [
      { nombre: 'Trípode Manfrotto', numeroSerie: 'MAN-015', fechaDevolucion: '2025-01-25', pedidoOrigen: 'PED-2025-040' },
    ],
    estado: 'Aprobado - Esperando devolución',
  },
  {
    id: 'PED-2025-047',
    usuario: 'Ana Martínez',
    proyecto: 'Evento de Graduación',
    cardinal: 3,
    fechaNecesidad: '2025-01-27',
    equiposEsperados: [
      { nombre: 'Grabadora Zoom H6', numeroSerie: 'H6-022', fechaDevolucion: '2025-01-26', pedidoOrigen: 'PED-2025-041' },
      { nombre: 'Monitor Atomos Ninja', numeroSerie: 'NIN-007', fechaDevolucion: '2025-01-26', pedidoOrigen: 'PED-2025-042' },
    ],
    estado: 'Aprobado - Esperando devolución',
  },
  {
    id: 'PED-2025-048',
    usuario: 'Carlos López',
    proyecto: 'Serie Web Institucional',
    cardinal: 4,
    fechaNecesidad: '2025-01-28',
    equiposEsperados: [
      { nombre: 'Cámara Sony FX3', numeroSerie: 'FX3-009', fechaDevolucion: '2025-01-27', pedidoOrigen: 'PED-2025-043' },
    ],
    estado: 'Aprobado - Esperando devolución',
  },
];

export function PedidosPrestamoView({ onNavigate }: Props) {
  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_MOCK);
  const [filtroEstado, setFiltroEstado] = useState<EstadoPedido | 'todos'>('todos');
  const [busqueda, setBusqueda] = useState('');

  const pedidosFiltrados = pedidos.filter(p => {
    const matchEstado = filtroEstado === 'todos' || p.estado === filtroEstado;
    const matchBusqueda = busqueda === '' || 
      p.numero.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.usuario.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.proyecto.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return matchEstado && matchBusqueda;
  });

  const getSemaforoColor = (horasRestantes?: number): string => {
    if (!horasRestantes) return '#6B7280';
    if (horasRestantes > 24) return '#00B87A';
    if (horasRestantes > 12) return '#F59E0B';
    return '#E53E3E';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Pedidos de Préstamo"
        subtitle="Gestión completa del ciclo de préstamos"
        icon={ShoppingCart}
        actions={[
          {
            label: 'Nuevo Pedido',
            onClick: () => onNavigate('pedidos-prestamo'), // TODO: Abrir modal de nuevo pedido
            primary: true,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* ── Pedidos Esperando Devoluciones ── */}
        <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px', marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Hourglass size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Pedidos Esperando Devoluciones para Salir
              </h3>
            </div>
            <span style={{
              padding: '4px 12px',
              backgroundColor: '#F59E0B15',
              color: '#F59E0B',
              borderRadius: '12px',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}>
              {PEDIDOS_ESPERANDO_DEVOLUCION.length} pedidos
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {PEDIDOS_ESPERANDO_DEVOLUCION.map((pedido) => {
              const fechaNecesidad = new Date(pedido.fechaNecesidad);
              const hoy = new Date();
              const diasRestantes = Math.ceil((fechaNecesidad.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
              const esUrgente = diasRestantes <= 2;

              return (
                <div
                  key={pedido.id}
                  style={{
                    padding: '16px',
                    backgroundColor: esUrgente ? '#F59E0B10' : '#F7F7FC',
                    borderRadius: '10px',
                    border: `2px solid ${esUrgente ? '#F59E0B' : '#E0E0EE'}`,
                  }}
                >
                  {/* Header del pedido */}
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
                        {esUrgente && (
                          <span style={{
                            padding: '2px 8px',
                            backgroundColor: '#F59E0B',
                            color: 'white',
                            borderRadius: '4px',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                          }}>
                            Urgente
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#3A3A52', marginBottom: '4px' }}>
                        <strong>{pedido.usuario}</strong> • {pedido.proyecto}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.75rem', color: '#6B7280' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} />
                          <span>Necesita: {fechaNecesidad.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</span>
                        </div>
                        {diasRestantes > 0 && (
                          <span style={{ color: esUrgente ? '#F59E0B' : '#6B7280' }}>
                            {diasRestantes} día{diasRestantes !== 1 ? 's' : ''} restante{diasRestantes !== 1 ? 's' : ''}
                          </span>
                        )}
                        {diasRestantes <= 0 && (
                          <span style={{ color: '#E53E3E', fontWeight: 600 }}>
                            ¡Vencido! {Math.abs(diasRestantes)} día{Math.abs(diasRestantes) !== 1 ? 's' : ''} de retraso
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => {/* TODO: Scroll o highlight del pedido en la lista */}}
                      style={{
                        padding: '6px 14px',
                        backgroundColor: RED_BLOOD,
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#6B0000';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = RED_BLOOD;
                      }}
                    >
                      Ver Detalle
                    </button>
                  </div>

                  {/* Equipos esperados */}
                  <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #E0E0EE' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#3A3A52', marginBottom: '8px' }}>
                      Equipos esperados ({pedido.equiposEsperados.length}):
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {pedido.equiposEsperados.map((equipo, idx) => {
                        const fechaDev = new Date(equipo.fechaDevolucion);
                        const hoy = new Date();
                        const diasHastaDev = Math.ceil((fechaDev.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
                        const devueltoHoy = diasHastaDev === 0;
                        const devueltoAyer = diasHastaDev === -1;

                        return (
                          <div
                            key={idx}
                            style={{
                              padding: '10px',
                              backgroundColor: devueltoHoy ? '#00B87A15' : devueltoAyer ? '#F59E0B15' : 'white',
                              borderRadius: '6px',
                              border: `1px solid ${devueltoHoy ? '#00B87A' : devueltoAyer ? '#F59E0B' : '#E0E0EE'}`,
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                              <div>
                                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#111118' }}>
                                  {equipo.nombre}
                                </span>
                                <span style={{ fontSize: '0.7rem', color: '#6B7280', marginLeft: '8px' }}>
                                  ({equipo.numeroSerie})
                                </span>
                              </div>
                              {devueltoHoy && (
                                <span style={{
                                  padding: '2px 6px',
                                  backgroundColor: '#00B87A',
                                  color: 'white',
                                  borderRadius: '4px',
                                  fontSize: '0.65rem',
                                  fontWeight: 600,
                                }}>
                                  Devuelto hoy
                                </span>
                              )}
                              {devueltoAyer && (
                                <span style={{
                                  padding: '2px 6px',
                                  backgroundColor: '#F59E0B',
                                  color: 'white',
                                  borderRadius: '4px',
                                  fontSize: '0.65rem',
                                  fontWeight: 600,
                                }}>
                                  Devuelto ayer
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.7rem', color: '#6B7280' }}>
                              Devolución esperada: <strong>{fechaDev.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</strong>
                              {diasHastaDev > 0 && ` (${diasHastaDev} día${diasHastaDev !== 1 ? 's' : ''})`}
                              {diasHastaDev < 0 && (
                                <span style={{ color: '#E53E3E', marginLeft: '4px' }}>
                                  • Atrasado {Math.abs(diasHastaDev)} día{Math.abs(diasHastaDev) !== 1 ? 's' : ''}
                                </span>
                              )}
                              <span style={{ marginLeft: '8px', color: '#9CA3AF' }}>
                                • Origen: {equipo.pedidoOrigen}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {PEDIDOS_ESPERANDO_DEVOLUCION.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
              <Hourglass size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
              <p style={{ margin: 0, fontSize: '0.85rem' }}>No hay pedidos esperando devoluciones</p>
            </div>
          )}
        </div>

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
          <input
            type="text"
            placeholder="Buscar por número, usuario o proyecto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{
              flex: 1,
              minWidth: '200px',
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          />
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value as EstadoPedido | 'todos')}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="todos">Todos los estados</option>
            {Object.entries(ESTADO_CONFIG).map(([key, config]) => (
              <option key={key} value={key}>{config.label}</option>
            ))}
          </select>
        </div>

        {/* ── Lista de Pedidos ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {pedidosFiltrados.map(pedido => {
            const estadoConfig = ESTADO_CONFIG[pedido.estado];
            const EstadoIcon = estadoConfig.icon;

            return (
              <div
                key={pedido.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  border: '1px solid #E0E0EE',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'start', gap: '16px' }}>
                  {/* Badge de Estado */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: '120px',
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      backgroundColor: `${estadoConfig.color}15`,
                      color: estadoConfig.color,
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                    }}>
                      <EstadoIcon size={14} />
                      {estadoConfig.label}
                    </div>
                    {pedido.estado === 'en-evaluacion' && pedido.horasRestantes && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11px',
                        color: getSemaforoColor(pedido.horasRestantes),
                        fontWeight: 600,
                      }}>
                        <div style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: getSemaforoColor(pedido.horasRestantes),
                        }} />
                        {pedido.horasRestantes}h restantes
                      </div>
                    )}
                  </div>

                  {/* Información Principal */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                        {pedido.numero}
                      </h3>
                      <div style={{
                        padding: '2px 8px',
                        backgroundColor: '#00E6FF15',
                        color: '#00E6FF',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}>
                        Cardinal {pedido.proyecto.cardinal}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#3A3A52' }}>
                        <User size={16} />
                        <span>{pedido.usuario.nombre}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#3A3A52' }}>
                        <Package size={16} />
                        <span>{pedido.kits.length} kit{pedido.kits.length !== 1 ? 's' : ''}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#3A3A52' }}>
                        <Calendar size={16} />
                        <span>{pedido.fechaInicio} → {pedido.fechaFin}</span>
                      </div>
                    </div>

                    <div style={{ fontSize: '13px', color: '#6B7280' }}>
                      Proyecto: <strong>{pedido.proyecto.nombre}</strong>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => {/* TODO: Ver detalle */}}
                      style={{
                        padding: '8px',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        borderRadius: '6px',
                      }}
                    >
                      <Eye size={18} style={{ color: '#3A3A52' }} />
                    </button>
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
