/* =====================================================
   Sistema de Préstamo Audiovisual
   Calendario — Vista global por unidad física
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  Calendar as CalendarIcon, Settings, ChevronLeft, ChevronRight,
  Clock, Package, CheckCircle2, AlertCircle,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

type TipoReserva = 'blanda' | 'dura' | 'en-prestamo';

interface EventoCalendario {
  id: string;
  unidadFisicaId: string;
  numeroSerie: string;
  articuloNombre: string;
  pedidoNumero: string;
  fechaInicio: string;
  fechaFin: string;
  tipo: TipoReserva;
  proyectoCardinal: number;
}

/* ── Mock data ─────────────────────────────────────── */
const EVENTOS_MOCK: EventoCalendario[] = [
  {
    id: 'e1',
    unidadFisicaId: 'u1',
    numeroSerie: 'SN-FX3-001',
    articuloNombre: 'Cámara Sony FX3',
    pedidoNumero: 'PED-2025-001',
    fechaInicio: '2025-01-25',
    fechaFin: '2025-02-08',
    tipo: 'dura',
    proyectoCardinal: 1,
  },
  {
    id: 'e2',
    unidadFisicaId: 'u2',
    numeroSerie: 'SN-FX3-002',
    articuloNombre: 'Cámara Sony FX3',
    pedidoNumero: 'PED-2025-002',
    fechaInicio: '2025-01-22',
    fechaFin: '2025-01-29',
    tipo: 'blanda',
    proyectoCardinal: 2,
  },
  {
    id: 'e3',
    unidadFisicaId: 'u3',
    numeroSerie: 'SN-FX3-003',
    articuloNombre: 'Cámara Sony FX3',
    pedidoNumero: 'PED-2025-003',
    fechaInicio: '2025-01-20',
    fechaFin: '2025-01-24',
    tipo: 'en-prestamo',
    proyectoCardinal: 3,
  },
];

const UNIDADES_MOCK = [
  { id: 'u1', numeroSerie: 'SN-FX3-001', articuloNombre: 'Cámara Sony FX3' },
  { id: 'u2', numeroSerie: 'SN-FX3-002', articuloNombre: 'Cámara Sony FX3' },
  { id: 'u3', numeroSerie: 'SN-FX3-003', articuloNombre: 'Cámara Sony FX3' },
  { id: 'u4', numeroSerie: 'SN-R5-001', articuloNombre: 'Cámara Canon EOS R5' },
];

export function CalendarioPrestamoView({ onNavigate }: Props) {
  const [fechaActual, setFechaActual] = useState(new Date());
  const [unidadSeleccionada, setUnidadSeleccionada] = useState<string | 'todas'>('todas');
  const [mostrarConfig, setMostrarConfig] = useState(false);
  const [turnoEntrega, setTurnoEntrega] = useState({ inicio: '08:00', fin: '13:00' });
  const [turnoRecepcion, setTurnoRecepcion] = useState({ inicio: '14:00', fin: '18:00' });

  const eventosFiltrados = unidadSeleccionada === 'todas'
    ? EVENTOS_MOCK
    : EVENTOS_MOCK.filter(e => e.unidadFisicaId === unidadSeleccionada);

  const getTipoColor = (tipo: TipoReserva) => {
    switch (tipo) {
      case 'dura': return '#3B82F6';
      case 'blanda': return '#F59E0B';
      case 'en-prestamo': return '#00B87A';
    }
  };

  const getTipoLabel = (tipo: TipoReserva) => {
    switch (tipo) {
      case 'dura': return 'Reserva Dura';
      case 'blanda': return 'Reserva Blanda';
      case 'en-prestamo': return 'En Préstamo';
    }
  };

  const navegarMes = (direccion: 'anterior' | 'siguiente') => {
    const nuevaFecha = new Date(fechaActual);
    nuevaFecha.setMonth(nuevaFecha.getMonth() + (direccion === 'siguiente' ? 1 : -1));
    setFechaActual(nuevaFecha);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Calendario Global"
        subtitle="Disponibilidad por unidad física con turnos editables"
        icon={CalendarIcon}
        actions={[
          {
            label: 'Configurar Turnos',
            onClick: () => setMostrarConfig(true),
            primary: false,
          },
        ]}
      />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* ── Sidebar de Unidades ── */}
        <div style={{
          width: '300px',
          borderRight: '1px solid #E0E0EE',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #E0E0EE' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: '#111118' }}>
              Unidades Físicas
            </h3>
            <button
              onClick={() => setUnidadSeleccionada('todas')}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: unidadSeleccionada === 'todas' ? '2px solid #8B0000' : '1px solid #E0E0EE',
                background: unidadSeleccionada === 'todas' ? '#8B000015' : 'transparent',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: unidadSeleccionada === 'todas' ? 600 : 500,
                color: '#111118',
                marginBottom: '8px',
              }}
            >
              Todas las unidades
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            {UNIDADES_MOCK.map(unidad => {
              const eventosUnidad = EVENTOS_MOCK.filter(e => e.unidadFisicaId === unidad.id);
              const isSelected = unidadSeleccionada === unidad.id;
              return (
                <button
                  key={unidad.id}
                  onClick={() => setUnidadSeleccionada(unidad.id)}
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
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#111118', marginBottom: '4px' }}>
                    {unidad.numeroSerie}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>
                    {unidad.articuloNombre}
                  </div>
                  <div style={{ fontSize: '11px', color: '#6B7280' }}>
                    {eventosUnidad.length} evento{eventosUnidad.length !== 1 ? 's' : ''}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Vista de Calendario ── */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {/* ── Controles de Navegación ── */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            backgroundColor: 'white',
            padding: '16px',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}>
            <button
              onClick={() => navegarMes('anterior')}
              style={{
                padding: '8px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                borderRadius: '6px',
              }}
            >
              <ChevronLeft size={20} style={{ color: '#3A3A52' }} />
            </button>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#111118' }}>
              {fechaActual.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
            </h2>
            <button
              onClick={() => navegarMes('siguiente')}
              style={{
                padding: '8px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                borderRadius: '6px',
              }}
            >
              <ChevronRight size={20} style={{ color: '#3A3A52' }} />
            </button>
          </div>

          {/* ── Turnos ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginBottom: '20px',
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Clock size={16} style={{ color: '#00B87A' }} />
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#111118' }}>
                  Entrega de Equipos
                </h3>
              </div>
              <div style={{ fontSize: '13px', color: '#3A3A52' }}>
                {turnoEntrega.inicio} — {turnoEntrega.fin}
              </div>
            </div>
            <div style={{
              backgroundColor: 'white',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Clock size={16} style={{ color: '#F59E0B' }} />
                <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#111118' }}>
                  Recepción de Equipos
                </h3>
              </div>
              <div style={{ fontSize: '13px', color: '#3A3A52' }}>
                {turnoRecepcion.inicio} — {turnoRecepcion.fin}
              </div>
            </div>
          </div>

          {/* ── Eventos del Calendario ── */}
          <div>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 600, color: '#111118' }}>
              Eventos del Mes
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {eventosFiltrados.map(evento => {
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#111118' }}>
                            {evento.numeroSerie}
                          </h4>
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
                        </div>
                        <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                          {evento.articuloNombre}
                        </p>
                      </div>
                      <div style={{
                        padding: '4px 8px',
                        backgroundColor: '#00E6FF15',
                        color: '#00E6FF',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}>
                        Cardinal {evento.proyectoCardinal}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#3A3A52' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CalendarIcon size={14} />
                        <span>{evento.fechaInicio} → {evento.fechaFin}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Package size={14} />
                        <span>{evento.pedidoNumero}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Modal de Configuración de Turnos ── */}
      {mostrarConfig && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }} onClick={() => setMostrarConfig(false)}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            width: '90%',
            maxWidth: '500px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: 700, color: '#111118' }}>
              Configurar Turnos
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>
                  Entrega de Equipos
                </label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input
                    type="time"
                    value={turnoEntrega.inicio}
                    onChange={(e) => setTurnoEntrega({ ...turnoEntrega, inicio: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                  />
                  <span>—</span>
                  <input
                    type="time"
                    value={turnoEntrega.fin}
                    onChange={(e) => setTurnoEntrega({ ...turnoEntrega, fin: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>
                  Recepción de Equipos
                </label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input
                    type="time"
                    value={turnoRecepcion.inicio}
                    onChange={(e) => setTurnoRecepcion({ ...turnoRecepcion, inicio: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                  />
                  <span>—</span>
                  <input
                    type="time"
                    value={turnoRecepcion.fin}
                    onChange={(e) => setTurnoRecepcion({ ...turnoRecepcion, fin: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                <button
                  onClick={() => setMostrarConfig(false)}
                  style={{
                    padding: '8px 16px',
                    border: '1px solid #E0E0EE',
                    background: 'white',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    // TODO: Guardar configuración
                    setMostrarConfig(false);
                  }}
                  style={{
                    padding: '8px 16px',
                    border: 'none',
                    background: '#8B0000',
                    color: 'white',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
