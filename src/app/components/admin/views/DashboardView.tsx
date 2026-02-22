/* =====================================================
   LabCine.UFSC — Dashboard Principal
   Sistema de Préstamo de Equipamiento Audiovisual
   ===================================================== */
import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { MainSection } from '../../../AdminDashboard';
import {
  LayoutDashboard, Package, CheckCircle, AlertTriangle,
  TrendingUp, Users, FolderOpen, Clock, ArrowUp, ArrowDown,
  Award, Zap, Target,
} from 'lucide-react';

const RED_BLOOD = '#8B0000';
interface Props { onNavigate: (s: MainSection) => void; }

/* ── Mock Data ─────────────────────────────────────── */
const EQUIPOS_POR_MES = [
  { mes: 'Jul', equipos: 45 },
  { mes: 'Ago', equipos: 52 },
  { mes: 'Sep', equipos: 48 },
  { mes: 'Oct', equipos: 61 },
  { mes: 'Nov', equipos: 55 },
  { mes: 'Dic', equipos: 67 },
  { mes: 'Ene', equipos: 72 },
];

const RANKING_EQUIPOS = [
  { nombre: 'Cámara Sony FX3', prestamos: 127, eficiencia: 94, promedioDias: 4.2 },
  { nombre: 'Micrófono Rode NTG5', prestamos: 98, eficiencia: 89, promedioDias: 3.8 },
  { nombre: 'Trípode Manfrotto', prestamos: 85, eficiencia: 92, promedioDias: 5.1 },
  { nombre: 'Grabadora Zoom H6', prestamos: 76, eficiencia: 87, promedioDias: 4.5 },
  { nombre: 'Monitor Atomos Ninja', prestamos: 64, eficiencia: 81, promedioDias: 3.9 },
];

const RANKING_USUARIOS = [
  { nombre: 'María González', prestamos: 23, atrasos: 1, puntos: 95 },
  { nombre: 'Juan Pérez', prestamos: 19, atrasos: 0, puntos: 100 },
  { nombre: 'Ana Martínez', prestamos: 17, atrasos: 2, puntos: 88 },
  { nombre: 'Carlos López', prestamos: 15, atrasos: 1, puntos: 92 },
  { nombre: 'Laura Fernández', prestamos: 14, atrasos: 0, puntos: 98 },
];

const RANKING_PROYECTOS = [
  { nombre: 'Documental Institucional', equipos: 145, cardinal: 1 },
  { nombre: 'Cortometraje Estudiantil', equipos: 98, cardinal: 2 },
  { nombre: 'Evento de Graduación', equipos: 76, cardinal: 3 },
  { nombre: 'Serie Web Institucional', equipos: 64, cardinal: 4 },
  { nombre: 'Taller de Producción', equipos: 52, cardinal: 5 },
];

const ANALISIS_EQUIPOS = [
  {
    equipo: 'Cámara Sony FX3',
    impacto: 'Reduciríamos los conflictos de disponibilidad en un 35%',
    mejoras: ['Menos esperas para proyectos prioritarios', 'Mayor flexibilidad en fechas', 'Mejor satisfacción de usuarios'],
  },
  {
    equipo: 'Micrófono Rode NTG5',
    impacto: 'Aumentaríamos la capacidad simultánea en un 28%',
    mejoras: ['Más proyectos en paralelo', 'Menos rechazos por falta de stock', 'Mayor rotación'],
  },
  {
    equipo: 'Trípode Manfrotto',
    impacto: 'Mejoraríamos la eficiencia operativa en un 22%',
    mejoras: ['Menos tiempo de espera', 'Mejor aprovechamiento de recursos', ' Mayor disponibilidad'],
  },
];

export function DashboardView({ onNavigate }: Props) {
  const [timeRange, setTimeRange] = useState('6m');

  // KPIs principales
  const kpis = [
    {
      label: 'Equipos Prestados',
      value: '47',
      icon: Package,
      color: RED_BLOOD,
      bg: '#8B000015',
      change: '+3 desde ayer',
      up: true,
    },
    {
      label: 'Equipos Disponibles',
      value: '128',
      icon: CheckCircle,
      color: '#00B87A',
      bg: '#00B87A15',
      change: '68% del inventario',
      up: null,
    },
    {
      label: 'Ingresan Hoy',
      value: '12',
      icon: ArrowDown,
      color: '#3B82F6',
      bg: '#3B82F615',
      change: 'Turno 14:00-18:00',
      up: null,
    },
    {
      label: 'Salen Hoy',
      value: '8',
      icon: ArrowUp,
      color: '#F59E0B',
      bg: '#F59E0B15',
      change: 'Turno 08:00-13:00',
      up: null,
    },
    {
      label: 'Préstamos Atrasados',
      value: '3',
      icon: AlertTriangle,
      color: '#E53E3E',
      bg: '#E53E3E15',
      change: 'Requieren atención',
      up: false,
    },
  ];

  // Promedio de días prestado por equipo
  const promedioDiasPorEquipo = 4.3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', backgroundColor: '#F7F7FC' }}>
      {/* ── Header ── */}
      <div style={{ padding: '22px 32px 18px', backgroundColor: '#fff', borderBottom: '1px solid #E9ECEF', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: `linear-gradient(135deg, ${RED_BLOOD} 0%, #A52A2A 100%)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <LayoutDashboard size={20} color="#fff" strokeWidth={2.5} />
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800', color: '#1A1A2E' }}>Dashboard</h1>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#6C757D' }}>
              LabCine.UFSC · Sistema de Préstamo Audiovisual
            </p>
          </div>
        </div>
      </div>

      {/* ── Contenido scrollable ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
        {/* ── KPIs Principales ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div
                key={i}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '14px',
                  border: '1px solid #E5E7EB',
                  padding: '20px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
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
                  {kpi.up !== null && (
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: '600',
                      color: kpi.up ? '#10B981' : '#EF4444',
                      backgroundColor: kpi.up ? '#D1FAE5' : '#FEE2E2',
                      padding: '3px 8px',
                      borderRadius: '6px',
                    }}>
                      {kpi.up ? '↑' : '↓'}
                    </span>
                  )}
                </div>
                <p style={{ color: '#6B7280', fontSize: '0.78rem', margin: '0 0 4px', fontWeight: 500 }}>{kpi.label}</p>
                <p style={{ color: '#111827', fontSize: '1.75rem', fontWeight: '800', margin: '0 0 4px', lineHeight: 1 }}>{kpi.value}</p>
                <p style={{ color: '#9CA3AF', fontSize: '0.7rem', margin: 0 }}>{kpi.change}</p>
              </div>
            );
          })}
        </div>

        {/* ── Gráfica: Equipos Prestados por Mes ── */}
        <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
              Equipos Prestados por Mes
            </h3>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                fontSize: '0.78rem',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="3m">3 meses</option>
              <option value="6m">6 meses</option>
              <option value="12m">12 meses</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={EQUIPOS_POR_MES}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="mes" stroke="#9CA3AF" style={{ fontSize: '0.72rem' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '0.72rem' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                }}
              />
              <Bar dataKey="equipos" fill={RED_BLOOD} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ── Rankings y Análisis ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          {/* Ranking de Equipos Más Prestados */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Award size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Ranking de Equipos Más Prestados
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {RANKING_EQUIPOS.map((eq, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px',
                    backgroundColor: idx === 0 ? '#8B000010' : '#F7F7FC',
                    borderRadius: '8px',
                    border: idx === 0 ? `2px solid ${RED_BLOOD}` : '1px solid #E0E0EE',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {idx === 0 && <Award size={14} color={RED_BLOOD} />}
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111118' }}>
                        {idx + 1}. {eq.nombre}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{eq.prestamos} préstamos</span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.7rem', color: '#6B7280' }}>
                    <span>Eficiencia: <strong style={{ color: '#00B87A' }}>{eq.eficiencia}%</strong></span>
                    <span>Promedio: <strong>{eq.promedioDias} días</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking de Usuarios */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Users size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Ranking de Usuarios
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {RANKING_USUARIOS.map((user, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px',
                    backgroundColor: idx === 0 ? '#8B000010' : '#F7F7FC',
                    borderRadius: '8px',
                    border: idx === 0 ? `2px solid ${RED_BLOOD}` : '1px solid #E0E0EE',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {idx === 0 && <Award size={14} color={RED_BLOOD} />}
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111118' }}>
                        {idx + 1}. {user.nombre}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{user.prestamos} préstamos</span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.7rem', color: '#6B7280' }}>
                    <span>Puntos: <strong style={{ color: user.puntos >= 95 ? '#00B87A' : '#F59E0B' }}>{user.puntos}</strong></span>
                    <span>Atrasos: <strong style={{ color: user.atrasos === 0 ? '#00B87A' : '#E53E3E' }}>{user.atrasos}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Ranking de Proyectos y Análisis de Equipos ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          {/* Ranking de Proyectos */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <FolderOpen size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Proyectos que Han Insumido Más Equipamiento
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {RANKING_PROYECTOS.map((proj, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px',
                    backgroundColor: proj.cardinal === 1 ? '#8B000010' : '#F7F7FC',
                    borderRadius: '8px',
                    border: proj.cardinal === 1 ? `2px solid ${RED_BLOOD}` : '1px solid #E0E0EE',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        padding: '2px 6px',
                        backgroundColor: proj.cardinal === 1 ? RED_BLOOD : '#00E6FF',
                        color: 'white',
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                      }}>
                        #{proj.cardinal}
                      </span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111118' }}>
                        {proj.nombre}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#6B7280' }}>
                    <strong>{proj.equipos} equipos</strong> utilizados en total
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Análisis: Si tuviésemos 3 más de estos equipos */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Zap size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Análisis de Impacto: +3 Equipos
              </h3>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: '0 0 16px', lineHeight: 1.5 }}>
              Si tuviésemos 3 unidades adicionales de estos equipos, mejoraríamos en:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {ANALISIS_EQUIPOS.map((analisis, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '14px',
                    backgroundColor: '#F7F7FC',
                    borderRadius: '8px',
                    border: '1px solid #E0E0EE',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Target size={14} color={RED_BLOOD} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#111118' }}>
                      {analisis.equipo}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: '#3A3A52', margin: '0 0 8px', lineHeight: 1.5 }}>
                    <strong style={{ color: RED_BLOOD }}>{analisis.impacto}</strong>
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.7rem', color: '#6B7280', lineHeight: 1.6 }}>
                    {analisis.mejoras.map((mejora, i) => (
                      <li key={i}>{mejora}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Métricas Adicionales ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* Promedio de Días Prestado por Equipo */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Clock size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Promedio de Días Prestado por Equipo
              </h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, color: RED_BLOOD, lineHeight: 1 }}>
                {promedioDiasPorEquipo}
              </span>
              <span style={{ fontSize: '1.2rem', color: '#6B7280', fontWeight: 500 }}>días</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: '12px 0 0', lineHeight: 1.5 }}>
              Tiempo promedio que permanece un equipo en préstamo antes de ser devuelto.
            </p>
          </div>

          {/* Mejores en Eficiencia */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #E5E7EB', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <TrendingUp size={18} color={RED_BLOOD} />
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '700', color: '#111827' }}>
                Mejores en Eficiencia
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {RANKING_EQUIPOS
                .sort((a, b) => b.eficiencia - a.eficiencia)
                .slice(0, 3)
                .map((eq, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '10px',
                      backgroundColor: '#F7F7FC',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#111118' }}>{eq.nombre}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '60px',
                        height: '6px',
                        backgroundColor: '#E0E0EE',
                        borderRadius: '3px',
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          width: `${eq.eficiencia}%`,
                          height: '100%',
                          backgroundColor: eq.eficiencia >= 90 ? '#00B87A' : eq.eficiencia >= 85 ? '#F59E0B' : '#E53E3E',
                          borderRadius: '3px',
                        }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#111118', minWidth: '35px' }}>
                        {eq.eficiencia}%
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
