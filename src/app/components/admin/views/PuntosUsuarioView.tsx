/* =====================================================
   Sistema de Préstamo Audiovisual
   Sistema de Puntos — Informativo, solo Coordinador
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  Award, Plus, Minus, Settings, Search, TrendingUp, TrendingDown,
  User, AlertCircle, CheckCircle2,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  puntosActuales: number;
  puntosIniciales: number;
  habilitado: boolean;
}

interface ConfiguracionPuntos {
  puntosIniciales: number;
  penalidadPorDia: number;
  diasGracia: number;
}

/* ── Mock data ─────────────────────────────────────── */
const USUARIOS_MOCK: Usuario[] = [
  { id: 'u1', nombre: 'Juan Pérez', email: 'juan@example.com', puntosActuales: 85, puntosIniciales: 100, habilitado: true },
  { id: 'u2', nombre: 'María González', email: 'maria@example.com', puntosActuales: 100, puntosIniciales: 100, habilitado: true },
  { id: 'u3', nombre: 'Carlos Ruiz', email: 'carlos@example.com', puntosActuales: 45, puntosIniciales: 100, habilitado: true },
  { id: 'u4', nombre: 'Ana Martínez', email: 'ana@example.com', puntosActuales: 120, puntosIniciales: 100, habilitado: true },
];

const CONFIG_INICIAL: ConfiguracionPuntos = {
  puntosIniciales: 100,
  penalidadPorDia: 5,
  diasGracia: 0,
};

export function PuntosUsuarioView({ onNavigate }: Props) {
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_MOCK);
  const [config, setConfig] = useState<ConfiguracionPuntos>(CONFIG_INICIAL);
  const [mostrarConfig, setMostrarConfig] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<Usuario | null>(null);
  const [ajustePuntos, setAjustePuntos] = useState(0);

  const usuariosFiltrados = usuarios.filter(u =>
    busqueda === '' ||
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    u.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const aplicarAjuste = (usuarioId: string, puntos: number) => {
    setUsuarios(prev => prev.map(u =>
      u.id === usuarioId ? { ...u, puntosActuales: Math.max(0, u.puntosActuales + puntos) } : u
    ));
    setUsuarioSeleccionado(null);
    setAjustePuntos(0);
  };

  const getPuntosColor = (puntos: number) => {
    if (puntos >= 80) return '#00B87A';
    if (puntos >= 50) return '#F59E0B';
    return '#E53E3E';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Sistema de Puntos"
        subtitle="Informativo — Solo Coordinador puede ajustar puntos"
        icon={Award}
        actions={[
          {
            label: 'Configurar Sistema',
            onClick: () => setMostrarConfig(true),
            primary: false,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* ── Alerta Informativo ── */}
        <div style={{
          backgroundColor: '#F59E0B15',
          border: '1px solid #F59E0B40',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'start',
          gap: '12px',
        }}>
          <AlertCircle size={20} style={{ color: '#F59E0B', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#F59E0B', marginBottom: '4px' }}>
              Sistema Informativo
            </div>
            <div style={{ fontSize: '13px', color: '#3A3A52' }}>
              El sistema de puntos es informativo y no bloquea pedidos automáticamente. El Coordinador puede sumar o quitar puntos arbitrariamente en cualquier momento.
            </div>
          </div>
        </div>

        {/* ── Búsqueda ── */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}>
          <div style={{ position: 'relative' }}>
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

        {/* ── Lista de Usuarios ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {usuariosFiltrados.map(usuario => {
            const puntosColor = getPuntosColor(usuario.puntosActuales);
            return (
              <div
                key={usuario.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  border: '1px solid #E0E0EE',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                      {usuario.nombre}
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                      {usuario.email}
                    </p>
                  </div>
                  {usuario.habilitado ? (
                    <CheckCircle2 size={18} style={{ color: '#00B87A' }} />
                  ) : (
                    <AlertCircle size={18} style={{ color: '#E53E3E' }} />
                  )}
                </div>

                <div style={{
                  padding: '16px',
                  backgroundColor: '#F7F7FC',
                  borderRadius: '8px',
                  marginBottom: '16px',
                }}>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>Puntos Actuales</div>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: puntosColor, marginBottom: '4px' }}>
                    {usuario.puntosActuales}
                  </div>
                  <div style={{ fontSize: '11px', color: '#6B7280' }}>
                    Inicial: {usuario.puntosIniciales}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => {
                      setUsuarioSeleccionado(usuario);
                      setAjustePuntos(10);
                    }}
                    style={{
                      flex: 1,
                      padding: '8px',
                      border: 'none',
                      background: '#00B87A',
                      color: 'white',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                    }}
                  >
                    <Plus size={14} />
                    +10
                  </button>
                  <button
                    onClick={() => {
                      setUsuarioSeleccionado(usuario);
                      setAjustePuntos(-10);
                    }}
                    style={{
                      flex: 1,
                      padding: '8px',
                      border: 'none',
                      background: '#E53E3E',
                      color: 'white',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                    }}
                  >
                    <Minus size={14} />
                    -10
                  </button>
                  <button
                    onClick={() => {
                      setUsuarioSeleccionado(usuario);
                      setAjustePuntos(0);
                    }}
                    style={{
                      padding: '8px',
                      border: '1px solid #E0E0EE',
                      background: 'white',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    <Settings size={14} style={{ color: '#3A3A52' }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Modal Ajuste Manual ── */}
      {usuarioSeleccionado && (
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
        }} onClick={() => {
          setUsuarioSeleccionado(null);
          setAjustePuntos(0);
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            width: '90%',
            maxWidth: '400px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 700, color: '#111118' }}>
              Ajustar Puntos - {usuarioSeleccionado.nombre}
            </h3>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', color: '#6B7280', marginBottom: '8px' }}>Puntos actuales: {usuarioSeleccionado.puntosActuales}</div>
              <input
                type="number"
                value={ajustePuntos}
                onChange={(e) => setAjustePuntos(parseInt(e.target.value) || 0)}
                placeholder="Cantidad de puntos"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #E0E0EE',
                  borderRadius: '6px',
                  fontSize: '14px',
                }}
              />
              <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
                Nuevo total: {usuarioSeleccionado.puntosActuales + ajustePuntos}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setUsuarioSeleccionado(null);
                  setAjustePuntos(0);
                }}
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
                onClick={() => aplicarAjuste(usuarioSeleccionado.id, ajustePuntos)}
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
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Modal Configuración ── */}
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
              Configuración del Sistema de Puntos
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>
                  Puntos Iniciales
                </label>
                <input
                  type="number"
                  value={config.puntosIniciales}
                  onChange={(e) => setConfig({ ...config, puntosIniciales: parseInt(e.target.value) || 0 })}
                  style={{ width: '100%', padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>
                  Penalidad por Día de Atraso
                </label>
                <input
                  type="number"
                  value={config.penalidadPorDia}
                  onChange={(e) => setConfig({ ...config, penalidadPorDia: parseInt(e.target.value) || 0 })}
                  style={{ width: '100%', padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600, color: '#3A3A52' }}>
                  Días de Gracia
                </label>
                <input
                  type="number"
                  value={config.diasGracia}
                  onChange={(e) => setConfig({ ...config, diasGracia: parseInt(e.target.value) || 0 })}
                  style={{ width: '100%', padding: '8px', border: '1px solid #E0E0EE', borderRadius: '6px', fontSize: '14px' }}
                />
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
