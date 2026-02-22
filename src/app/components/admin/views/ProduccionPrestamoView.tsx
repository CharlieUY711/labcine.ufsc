/* =====================================================
   Sistema de Préstamo Audiovisual
   Producción — Motor de Disponibilidad
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  Cpu, Search, CheckCircle2, XCircle, AlertCircle, Clock,
  Calendar, Package, ArrowRight, RefreshCw,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

type TipoReserva = 'blanda' | 'dura';

interface Reserva {
  id: string;
  unidadFisicaId: string;
  numeroSerie: string;
  articuloNombre: string;
  pedidoId: string;
  pedidoNumero: string;
  proyectoCardinal: number;
  fechaInicio: string;
  fechaFin: string;
  tipo: TipoReserva;
}

interface EvaluacionDisponibilidad {
  pedidoId: string;
  pedidoNumero: string;
  fechaEvaluacion: string;
  estado: 'disponible' | 'con-sustitutos' | 'fechas-alternativas' | 'no-disponible';
  unidadesDisponibles: Array<{
    unidadId: string;
    numeroSerie: string;
    articuloNombre: string;
    disponible: boolean;
    sustituto?: string;
  }>;
  fechasAlternativas?: Array<{
    fechaInicio: string;
    fechaFin: string;
    unidadesDisponibles: number;
  }>;
  sustitutosSugeridos?: Array<{
    articuloId: string;
    nombre: string;
    unidadesDisponibles: number;
  }>;
}

/* ── Mock data ─────────────────────────────────────── */
const RESERVAS_MOCK: Reserva[] = [
  {
    id: 'r1',
    unidadFisicaId: 'u1',
    numeroSerie: 'SN-FX3-001',
    articuloNombre: 'Cámara Sony FX3',
    pedidoId: 'p1',
    pedidoNumero: 'PED-2025-001',
    proyectoCardinal: 1,
    fechaInicio: '2025-01-25',
    fechaFin: '2025-02-08',
    tipo: 'dura',
  },
  {
    id: 'r2',
    unidadFisicaId: 'u2',
    numeroSerie: 'SN-FX3-002',
    articuloNombre: 'Cámara Sony FX3',
    pedidoId: 'p2',
    pedidoNumero: 'PED-2025-002',
    proyectoCardinal: 2,
    fechaInicio: '2025-01-22',
    fechaFin: '2025-01-29',
    tipo: 'blanda',
  },
];

const EVALUACIONES_MOCK: EvaluacionDisponibilidad[] = [
  {
    pedidoId: 'p3',
    pedidoNumero: 'PED-2025-003',
    fechaEvaluacion: '2025-01-20T10:00:00',
    estado: 'con-sustitutos',
    unidadesDisponibles: [
      { unidadId: 'u1', numeroSerie: 'SN-FX3-001', articuloNombre: 'Cámara Sony FX3', disponible: false },
      { unidadId: 'u4', numeroSerie: 'SN-R5-001', articuloNombre: 'Cámara Canon EOS R5', disponible: true, sustituto: 'SN-FX3-001' },
    ],
    sustitutosSugeridos: [
      { articuloId: 'a2', nombre: 'Cámara Canon EOS R5', unidadesDisponibles: 1 },
    ],
  },
];

export function ProduccionPrestamoView({ onNavigate }: Props) {
  const [reservas, setReservas] = useState<Reserva[]>(RESERVAS_MOCK);
  const [evaluaciones, setEvaluaciones] = useState<EvaluacionDisponibilidad[]>(EVALUACIONES_MOCK);
  const [filtroTipo, setFiltroTipo] = useState<'todos' | 'blanda' | 'dura'>('todos');

  const reservasFiltradas = reservas.filter(r => 
    filtroTipo === 'todos' || r.tipo === filtroTipo
  );

  const getEstadoColor = (estado: EvaluacionDisponibilidad['estado']) => {
    switch (estado) {
      case 'disponible': return '#00B87A';
      case 'con-sustitutos': return '#F59E0B';
      case 'fechas-alternativas': return '#3B82F6';
      case 'no-disponible': return '#E53E3E';
    }
  };

  const getEstadoLabel = (estado: EvaluacionDisponibilidad['estado']) => {
    switch (estado) {
      case 'disponible': return 'Disponible';
      case 'con-sustitutos': return 'Con Sustitutos';
      case 'fechas-alternativas': return 'Fechas Alternativas';
      case 'no-disponible': return 'No Disponible';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Motor de Disponibilidad"
        subtitle="Evaluación de disponibilidad, reservas blandas y duras"
        icon={Cpu}
        actions={[
          {
            label: 'Evaluar Disponibilidad',
            onClick: () => {/* TODO: Modal evaluación */},
            primary: true,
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
          alignItems: 'center',
        }}>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>Filtrar por tipo:</span>
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value as any)}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="todos">Todas las reservas</option>
            <option value="blanda">Solo reservas blandas</option>
            <option value="dura">Solo reservas duras</option>
          </select>
        </div>

        {/* ── Reservas Activas ── */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700, color: '#111118' }}>
            Reservas Activas ({reservasFiltradas.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {reservasFiltradas.map(reserva => (
              <div
                key={reserva.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '16px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  border: `2px solid ${reserva.tipo === 'dura' ? '#3B82F6' : '#F59E0B'}`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#111118' }}>
                        {reserva.numeroSerie}
                      </h3>
                      <span style={{
                        padding: '2px 8px',
                        backgroundColor: reserva.tipo === 'dura' ? '#3B82F615' : '#F59E0B15',
                        color: reserva.tipo === 'dura' ? '#3B82F6' : '#F59E0B',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}>
                        {reserva.tipo === 'dura' ? 'Reserva Dura' : 'Reserva Blanda'}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                      {reserva.articuloNombre}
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
                    Cardinal {reserva.proyectoCardinal}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#3A3A52' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} />
                    <span>{reserva.fechaInicio} → {reserva.fechaFin}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Package size={14} />
                    <span>{reserva.pedidoNumero}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Evaluaciones Recientes ── */}
        <div>
          <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700, color: '#111118' }}>
            Evaluaciones Recientes ({evaluaciones.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {evaluaciones.map(evaluacion => {
              const estadoColor = getEstadoColor(evaluacion.estado);
              return (
                <div
                  key={evaluacion.pedidoId}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '20px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    border: `2px solid ${estadoColor}40`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                          {evaluacion.pedidoNumero}
                        </h3>
                        <span style={{
                          padding: '4px 10px',
                          backgroundColor: `${estadoColor}15`,
                          color: estadoColor,
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                        }}>
                          {getEstadoLabel(evaluacion.estado)}
                        </span>
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#6B7280' }}>
                        Evaluado: {new Date(evaluacion.fechaEvaluacion).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Unidades evaluadas */}
                  <div style={{ marginBottom: '16px' }}>
                    <h4 style={{ margin: '0 0 8px 0', fontSize: '13px', fontWeight: 600, color: '#3A3A52' }}>
                      Unidades Evaluadas:
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {evaluacion.unidadesDisponibles.map((u, idx) => (
                        <div key={idx} style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px',
                          backgroundColor: '#F7F7FC',
                          borderRadius: '6px',
                        }}>
                          {u.disponible ? (
                            <CheckCircle2 size={16} style={{ color: '#00B87A' }} />
                          ) : (
                            <XCircle size={16} style={{ color: '#E53E3E' }} />
                          )}
                          <span style={{ fontSize: '13px', color: '#3A3A52' }}>
                            {u.numeroSerie} - {u.articuloNombre}
                          </span>
                          {u.sustituto && (
                            <>
                              <ArrowRight size={14} style={{ color: '#6B7280' }} />
                              <span style={{ fontSize: '12px', color: '#6B7280', fontStyle: 'italic' }}>
                                Sustituto: {u.sustituto}
                              </span>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sustitutos sugeridos */}
                  {evaluacion.sustitutosSugeridos && evaluacion.sustitutosSugeridos.length > 0 && (
                    <div style={{
                      padding: '12px',
                      backgroundColor: '#F59E0B15',
                      borderRadius: '8px',
                      border: '1px solid #F59E0B40',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                        <AlertCircle size={14} style={{ color: '#F59E0B' }} />
                        <span style={{ fontSize: '12px', fontWeight: 600, color: '#F59E0B' }}>
                          Sustitutos Sugeridos:
                        </span>
                      </div>
                      {evaluacion.sustitutosSugeridos.map((s, idx) => (
                        <div key={idx} style={{ fontSize: '13px', color: '#3A3A52', marginLeft: '20px' }}>
                          • {s.nombre} ({s.unidadesDisponibles} disponible{s.unidadesDisponibles !== 1 ? 's' : ''})
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
