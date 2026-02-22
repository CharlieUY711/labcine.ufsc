/* =====================================================
   Sistema de Préstamo Audiovisual
   Foja de Usuario — Historial de comportamiento
   Solo visible para Coordinador
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  FileText, Search, User, Calendar, Package, AlertCircle,
  CheckCircle2, XCircle, Clock, TrendingDown, TrendingUp,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

interface EventoFoja {
  id: string;
  fecha: string;
  tipo: 'prestamo' | 'devolucion' | 'atraso' | 'penalidad' | 'bonificacion';
  descripcion: string;
  pedidoNumero?: string;
  puntosAfectados?: number;
  observaciones?: string;
}

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  puntosActuales: number;
  puntosIniciales: number;
  totalPrestamos: number;
  totalAtrasos: number;
  eventos: EventoFoja[];
}

/* ── Mock data ─────────────────────────────────────── */
const USUARIOS_MOCK: Usuario[] = [
  {
    id: 'u1',
    nombre: 'Juan Pérez',
    email: 'juan@example.com',
    puntosActuales: 85,
    puntosIniciales: 100,
    totalPrestamos: 12,
    totalAtrasos: 2,
    eventos: [
      {
        id: 'e1',
        fecha: '2025-01-15',
        tipo: 'prestamo',
        descripcion: 'Préstamo completado exitosamente',
        pedidoNumero: 'PED-2025-001',
      },
      {
        id: 'e2',
        fecha: '2025-01-10',
        tipo: 'atraso',
        descripcion: 'Devolución con 3 días de atraso',
        pedidoNumero: 'PED-2024-045',
        puntosAfectados: -15,
        observaciones: 'Atraso justificado por emergencia familiar',
      },
      {
        id: 'e3',
        fecha: '2025-01-05',
        tipo: 'bonificacion',
        descripcion: 'Bonificación por buen uso',
        puntosAfectados: 10,
        observaciones: 'Equipos devueltos en excelente estado',
      },
    ],
  },
];

export function FojaUsuarioView({ onNavigate }: Props) {
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_MOCK);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<Usuario | null>(usuarios[0]);
  const [busqueda, setBusqueda] = useState('');

  const usuariosFiltrados = usuarios.filter(u =>
    busqueda === '' ||
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const getTipoIcon = (tipo: EventoFoja['tipo']) => {
    switch (tipo) {
      case 'prestamo': return Package;
      case 'devolucion': return CheckCircle2;
      case 'atraso': return AlertCircle;
      case 'penalidad': return TrendingDown;
      case 'bonificacion': return TrendingUp;
    }
  };

  const getTipoColor = (tipo: EventoFoja['tipo']) => {
    switch (tipo) {
      case 'prestamo': return '#3B82F6';
      case 'devolucion': return '#00B87A';
      case 'atraso': return '#F59E0B';
      case 'penalidad': return '#E53E3E';
      case 'bonificacion': return '#00B87A';
    }
  };

  const getTipoLabel = (tipo: EventoFoja['tipo']) => {
    switch (tipo) {
      case 'prestamo': return 'Préstamo';
      case 'devolucion': return 'Devolución';
      case 'atraso': return 'Atraso';
      case 'penalidad': return 'Penalidad';
      case 'bonificacion': return 'Bonificación';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Foja de Usuario"
        subtitle="Historial de comportamiento — Solo Coordinador"
        icon={FileText}
      />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* ── Lista de Usuarios ── */}
        <div style={{
          width: '350px',
          borderRight: '1px solid #E0E0EE',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #E0E0EE' }}>
            <div style={{ position: 'relative', marginBottom: '12px' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
              <input
                type="text"
                placeholder="Buscar usuarios..."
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
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            {usuariosFiltrados.map(usuario => {
              const isSelected = usuarioSeleccionado?.id === usuario.id;
              return (
                <button
                  key={usuario.id}
                  onClick={() => setUsuarioSeleccionado(usuario)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: isSelected ? '2px solid #8B0000' : '1px solid #E0E0EE',
                    background: isSelected ? '#8B000015' : 'transparent',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    marginBottom: '8px',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#111118', marginBottom: '4px' }}>
                    {usuario.nombre}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>
                    {usuario.email}
                  </div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#6B7280' }}>
                    <span>{usuario.puntosActuales} puntos</span>
                    <span>{usuario.totalPrestamos} préstamos</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Detalle de Foja ── */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {usuarioSeleccionado ? (
            <>
              {/* ── Resumen ── */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '20px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}>
                <h2 style={{ margin: '0 0 20px 0', fontSize: '20px', fontWeight: 700, color: '#111118' }}>
                  {usuarioSeleccionado.nombre}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Puntos Actuales</div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: usuarioSeleccionado.puntosActuales >= 80 ? '#00B87A' : usuarioSeleccionado.puntosActuales >= 50 ? '#F59E0B' : '#E53E3E' }}>
                      {usuarioSeleccionado.puntosActuales}
                    </div>
                    <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '4px' }}>
                      Inicial: {usuarioSeleccionado.puntosIniciales}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Total Préstamos</div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#111118' }}>
                      {usuarioSeleccionado.totalPrestamos}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Total Atrasos</div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: usuarioSeleccionado.totalAtrasos > 0 ? '#E53E3E' : '#00B87A' }}>
                      {usuarioSeleccionado.totalAtrasos}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Historial de Eventos ── */}
              <div>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                  Historial de Eventos ({usuarioSeleccionado.eventos.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {usuarioSeleccionado.eventos.map(evento => {
                    const TipoIcon = getTipoIcon(evento.tipo);
                    const tipoColor = getTipoColor(evento.tipo);
                    return (
                      <div
                        key={evento.id}
                        style={{
                          backgroundColor: 'white',
                          borderRadius: '12px',
                          padding: '16px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                          borderLeft: `4px solid ${tipoColor}`,
                        }}
                      >
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            backgroundColor: `${tipoColor}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}>
                            <TipoIcon size={20} style={{ color: tipoColor }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <span style={{
                                padding: '2px 8px',
                                backgroundColor: `${tipoColor}15`,
                                color: tipoColor,
                                borderRadius: '4px',
                                fontSize: '11px',
                                fontWeight: 600,
                              }}>
                                {getTipoLabel(evento.tipo)}
                              </span>
                              <span style={{ fontSize: '12px', color: '#6B7280' }}>
                                {new Date(evento.fecha).toLocaleDateString()}
                              </span>
                              {evento.puntosAfectados && (
                                <span style={{
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  color: evento.puntosAfectados > 0 ? '#00B87A' : '#E53E3E',
                                }}>
                                  {evento.puntosAfectados > 0 ? '+' : ''}{evento.puntosAfectados} puntos
                                </span>
                              )}
                            </div>
                            <p style={{ margin: '4px 0', fontSize: '14px', color: '#111118' }}>
                              {evento.descripcion}
                            </p>
                            {evento.pedidoNumero && (
                              <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
                                Pedido: {evento.pedidoNumero}
                              </div>
                            )}
                            {evento.observaciones && (
                              <div style={{
                                marginTop: '8px',
                                padding: '8px',
                                backgroundColor: '#F7F7FC',
                                borderRadius: '6px',
                                fontSize: '12px',
                                color: '#6B7280',
                                fontStyle: 'italic',
                              }}>
                                {evento.observaciones}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: '#6B7280',
              fontSize: '14px',
            }}>
              Selecciona un usuario para ver su foja
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
