/* =====================================================
   LabCine.UFSC
   Landing Page — Noticias, Calendario y Comunicación
   ===================================================== */
import React, { useState } from 'react';
import {
  Newspaper, Calendar, MessageSquare, Bell, Clock, User,
  ChevronRight, ExternalLink, Filter, LayoutDashboard,
} from 'lucide-react';
import { useI18n } from '../../../utils/i18n/context';
import { useNavigate } from 'react-router';

interface Noticia {
  id: string;
  titulo: string;
  contenido: string;
  fecha: string;
  autor: string;
  categoria: 'general' | 'equipamiento' | 'normativas' | 'eventos';
  destacada: boolean;
}

interface EventoCalendario {
  id: string;
  titulo: string;
  fecha: string;
  hora?: string;
  tipo: 'reunion' | 'capacitacion' | 'mantenimiento' | 'evento';
  descripcion?: string;
}

interface Comunicado {
  id: string;
  titulo: string;
  contenido: string;
  fecha: string;
  prioridad: 'alta' | 'media' | 'baja';
  leido: boolean;
}

/* ── Mock data ─────────────────────────────────────── */
const NOTICIAS_MOCK: Noticia[] = [
  {
    id: 'n1',
    titulo: 'Nuevo Equipamiento Disponible',
    contenido: 'Se ha incorporado al inventario una nueva cámara Sony FX3 y equipamiento de audio profesional. Ya está disponible para préstamos.',
    fecha: '2025-01-20',
    autor: 'Gabriel Varalla',
    categoria: 'equipamiento',
    destacada: true,
  },
  {
    id: 'n2',
    titulo: 'Actualización de Normativas de Préstamo',
    contenido: 'Se han actualizado las normativas de préstamo. Por favor, revisar los nuevos plazos máximos de devolución por tipo de proyecto.',
    fecha: '2025-01-18',
    autor: 'Gabriel Varalla',
    categoria: 'normativas',
    destacada: false,
  },
  {
    id: 'n3',
    titulo: 'Capacitación en Uso de Equipamiento',
    contenido: 'Próxima capacitación sobre uso correcto de cámaras y equipamiento de audio. Fecha a confirmar.',
    fecha: '2025-01-15',
    autor: 'Gabriel Varalla',
    categoria: 'eventos',
    destacada: false,
  },
];

const EVENTOS_MOCK: EventoCalendario[] = [
  {
    id: 'e1',
    titulo: 'Reunión de Coordinación',
    fecha: '2025-01-25',
    hora: '10:00',
    tipo: 'reunion',
    descripcion: 'Reunión mensual del equipo de coordinación',
  },
  {
    id: 'e2',
    titulo: 'Mantenimiento Preventivo',
    fecha: '2025-01-28',
    hora: '14:00',
    tipo: 'mantenimiento',
    descripcion: 'Revisión y mantenimiento de equipamiento',
  },
  {
    id: 'e3',
    titulo: 'Capacitación en Edición',
    fecha: '2025-02-05',
    hora: '09:00',
    tipo: 'capacitacion',
    descripcion: 'Taller de edición de video con Premiere Pro',
  },
];

const COMUNICADOS_MOCK: Comunicado[] = [
  {
    id: 'c1',
    titulo: 'Recordatorio: Devolución de Equipos',
    contenido: 'Recordatorio: Los equipos del pedido PED-2025-001 deben ser devueltos el 08/02/2025 en el turno de recepción (14:00 - 18:00).',
    fecha: '2025-01-22',
    prioridad: 'alta',
    leido: false,
  },
  {
    id: 'c2',
    titulo: 'Nuevo Sistema de Notificaciones',
    contenido: 'El sistema ahora envía notificaciones por WhatsApp. Configura tu número en tu perfil de usuario.',
    fecha: '2025-01-20',
    prioridad: 'media',
    leido: true,
  },
  {
    id: 'c3',
    titulo: 'Horarios de Atención',
    contenido: 'Recordatorio: Entrega de equipos de 08:00 a 13:00. Recepción de equipos de 14:00 a 18:00.',
    fecha: '2025-01-19',
    prioridad: 'baja',
    leido: true,
  },
];

const RED_BLOOD = '#8B0000';

export function LandingPageView() {
  const { t, language } = useI18n();
  const navigate = useNavigate();
  const [noticias, setNoticias] = useState<Noticia[]>(NOTICIAS_MOCK);
  const [eventos, setEventos] = useState<EventoCalendario[]>(EVENTOS_MOCK);
  const [comunicados, setComunicados] = useState<Comunicado[]>(COMUNICADOS_MOCK);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas');

  const noticiasFiltradas = filtroCategoria === 'todas'
    ? noticias
    : noticias.filter(n => n.categoria === filtroCategoria);

  const getTipoColor = (tipo: EventoCalendario['tipo']) => {
    switch (tipo) {
      case 'reunion': return '#3B82F6';
      case 'capacitacion': return '#00B87A';
      case 'mantenimiento': return '#F59E0B';
      case 'evento': return RED_BLOOD;
    }
  };

  const getTipoLabel = (tipo: EventoCalendario['tipo']) => {
    switch (tipo) {
      case 'reunion': return 'Reunión';
      case 'capacitacion': return 'Capacitación';
      case 'mantenimiento': return 'Mantenimiento';
      case 'evento': return 'Evento';
    }
  };

  const getPrioridadColor = (prioridad: Comunicado['prioridad']) => {
    switch (prioridad) {
      case 'alta': return '#E53E3E';
      case 'media': return '#F59E0B';
      case 'baja': return '#6B7280';
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F7F7FC' }}>
      {/* ── Header ── */}
      <header style={{
        backgroundColor: RED_BLOOD,
        color: 'white',
        padding: '24px 32px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 800, color: 'white' }}>
                LabCine.UFSC
              </h1>
              <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}>
                {t.landing.subtitulo}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={() => navigate('/user')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: 'white',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                }}
              >
                <User size={16} />
                {language === 'es' ? 'Mi Dashboard' : 'Meu Painel'}
              </button>
              <button
                onClick={() => navigate('/admin')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: 'white',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                }}
              >
                <LayoutDashboard size={16} />
                {t.landing.irAlDashboard}
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '14px',
                }}>
                  GV
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>Gabriel Varalla</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>Coordinador</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Contenido Principal ── */}
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          {/* ── Columna Izquierda: Noticias ── */}
          <div>
            {/* ── Noticias ── */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              marginBottom: '24px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: `linear-gradient(135deg, ${RED_BLOOD} 0%, #A52A2A 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Newspaper size={20} color="#fff" />
                  </div>
                  <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111118' }}>
                    {t.landing.noticias}
                  </h2>
                </div>
                <select
                  value={filtroCategoria}
                  onChange={(e) => setFiltroCategoria(e.target.value)}
                  style={{
                    padding: '6px 12px',
                    border: '1px solid #E0E0EE',
                    borderRadius: '6px',
                    fontSize: '13px',
                  }}
                >
                  <option value="todas">Todas las categorías</option>
                  <option value="general">General</option>
                  <option value="equipamiento">Equipamiento</option>
                  <option value="normativas">Normativas</option>
                  <option value="eventos">Eventos</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {noticiasFiltradas.map(noticia => (
                  <div
                    key={noticia.id}
                    style={{
                      padding: '16px',
                      backgroundColor: noticia.destacada ? '#8B000010' : '#F7F7FC',
                      borderRadius: '8px',
                      border: noticia.destacada ? `2px solid ${RED_BLOOD}` : '1px solid #E0E0EE',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                        {noticia.titulo}
                      </h3>
                      {noticia.destacada && (
                        <span style={{
                          padding: '2px 8px',
                          backgroundColor: RED_BLOOD,
                          color: 'white',
                          borderRadius: '4px',
                          fontSize: '10px',
                          fontWeight: 600,
                        }}>
                          Destacada
                        </span>
                      )}
                    </div>
                    <p style={{ margin: '8px 0', fontSize: '14px', color: '#3A3A52', lineHeight: 1.6 }}>
                      {noticia.contenido}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                      <div style={{ fontSize: '12px', color: '#6B7280' }}>
                        {noticia.autor} • {new Date(noticia.fecha).toLocaleDateString('es-ES')}
                      </div>
                      <span style={{
                        padding: '2px 8px',
                        backgroundColor: '#00E6FF15',
                        color: '#00E6FF',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: 600,
                      }}>
                        {noticia.categoria}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Columna Derecha: Calendario y Comunicados ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* ── Calendario ── */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${RED_BLOOD} 0%, #A52A2A 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Calendar size={20} color="#fff" />
                </div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111118' }}>
                  {t.landing.calendario}
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {EVENTOS_MOCK.map(evento => {
                  const tipoColor = getTipoColor(evento.tipo);
                  return (
                    <div
                      key={evento.id}
                      style={{
                        padding: '12px',
                        backgroundColor: '#F7F7FC',
                        borderRadius: '8px',
                        borderLeft: `4px solid ${tipoColor}`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '4px' }}>
                        <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#111118' }}>
                          {evento.titulo}
                        </h4>
                        <span style={{
                          padding: '2px 6px',
                          backgroundColor: `${tipoColor}15`,
                          color: tipoColor,
                          borderRadius: '4px',
                          fontSize: '10px',
                          fontWeight: 600,
                        }}>
                          {getTipoLabel(evento.tipo)}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
                        <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        {new Date(evento.fecha).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                        {evento.hora && ` • ${evento.hora}`}
                      </div>
                      {evento.descripcion && (
                        <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#6B7280' }}>
                          {evento.descripcion}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Comunicados ── */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${RED_BLOOD} 0%, #A52A2A 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <MessageSquare size={20} color="#fff" />
                </div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111118' }}>
                  {t.landing.comunicados}
                </h2>
                {comunicados.filter(c => !c.leido).length > 0 && (
                  <span style={{
                    padding: '2px 8px',
                    backgroundColor: '#E53E3E',
                    color: 'white',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}>
                    {comunicados.filter(c => !c.leido).length} nuevo{comunicados.filter(c => !c.leido).length !== 1 ? 's' : ''}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {comunicados.map(comunicado => {
                  const prioridadColor = getPrioridadColor(comunicado.prioridad);
                  return (
                    <div
                      key={comunicado.id}
                      onClick={() => setComunicados(prev => prev.map(c => c.id === comunicado.id ? { ...c, leido: true } : c))}
                      style={{
                        padding: '12px',
                        backgroundColor: comunicado.leido ? '#F7F7FC' : '#FFF4F0',
                        borderRadius: '8px',
                        border: `1px solid ${comunicado.leido ? '#E0E0EE' : prioridadColor}40`,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '4px' }}>
                        <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#111118' }}>
                          {comunicado.titulo}
                          {!comunicado.leido && (
                            <span style={{
                              display: 'inline-block',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: prioridadColor,
                              marginLeft: '8px',
                            }} />
                          )}
                        </h4>
                        <span style={{
                          padding: '2px 6px',
                          backgroundColor: `${prioridadColor}15`,
                          color: prioridadColor,
                          borderRadius: '4px',
                          fontSize: '10px',
                          fontWeight: 600,
                        }}>
                          {comunicado.prioridad.toUpperCase()}
                        </span>
                      </div>
                      <p style={{ margin: '4px 0', fontSize: '12px', color: '#6B7280', lineHeight: 1.5 }}>
                        {comunicado.contenido}
                      </p>
                      <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '8px' }}>
                        {new Date(comunicado.fecha).toLocaleDateString('es-ES')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
