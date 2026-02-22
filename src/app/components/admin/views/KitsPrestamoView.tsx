/* =====================================================
   Sistema de Préstamo Audiovisual
   Kits — Predefinidos y armado libre
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  Package, Plus, Edit, Trash2, Search, Grid3x3, List,
  CheckCircle2, XCircle, GripVertical,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

interface Articulo {
  id: string;
  nombre: string;
  categoria: string;
  disponible: boolean;
}

interface Kit {
  id: string;
  nombre: string;
  descripcion: string;
  predefinido: boolean; // true = plantilla, false = kit personalizado
  articulos: Array<{ articulo: Articulo; cantidad: number }>;
  activo: boolean;
}

/* ── Mock data ─────────────────────────────────────── */
const ARTICULOS_MOCK: Articulo[] = [
  { id: '1', nombre: 'Cámara Sony FX3', categoria: 'Cámaras', disponible: true },
  { id: '2', nombre: 'Micrófono Rode NTG5', categoria: 'Audio', disponible: true },
  { id: '3', nombre: 'Trípode Manfrotto', categoria: 'Soporte', disponible: true },
  { id: '4', nombre: 'Grabadora Zoom H6', categoria: 'Audio', disponible: true },
  { id: '5', nombre: 'Monitor Atomos Ninja V', categoria: 'Monitores', disponible: true },
];

const KITS_MOCK: Kit[] = [
  {
    id: '1',
    nombre: 'Kit Cámara Básico',
    descripcion: 'Kit estándar para grabación básica',
    predefinido: true,
    articulos: [
      { articulo: ARTICULOS_MOCK[0], cantidad: 1 },
      { articulo: ARTICULOS_MOCK[2], cantidad: 1 },
    ],
    activo: true,
  },
  {
    id: '2',
    nombre: 'Kit Audio',
    descripcion: 'Equipamiento completo de audio',
    predefinido: true,
    articulos: [
      { articulo: ARTICULOS_MOCK[1], cantidad: 2 },
      { articulo: ARTICULOS_MOCK[3], cantidad: 1 },
    ],
    activo: true,
  },
];

export function KitsPrestamoView({ onNavigate }: Props) {
  const [kits, setKits] = useState<Kit[]>(KITS_MOCK);
  const [vista, setVista] = useState<'grid' | 'list'>('grid');
  const [busqueda, setBusqueda] = useState('');
  const [filtroPredefinido, setFiltroPredefinido] = useState<'todos' | 'predefinidos' | 'personalizados'>('todos');

  const kitsFiltrados = kits.filter(kit => {
    const matchBusqueda = busqueda === '' || 
      kit.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      kit.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    const matchFiltro = filtroPredefinido === 'todos' ||
      (filtroPredefinido === 'predefinidos' && kit.predefinido) ||
      (filtroPredefinido === 'personalizados' && !kit.predefinido);
    return matchBusqueda && matchFiltro;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Kits de Equipamiento"
        subtitle="Kits predefinidos y armado libre"
        icon={Package}
        actions={[
          {
            label: 'Nuevo Kit Predefinido',
            onClick: () => {/* TODO: Modal nuevo kit */},
            primary: true,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* ── Filtros y Controles ── */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
              <input
                type="text"
                placeholder="Buscar kits..."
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
          <select
            value={filtroPredefinido}
            onChange={(e) => setFiltroPredefinido(e.target.value as any)}
            style={{
              padding: '8px 12px',
              border: '1px solid #E0E0EE',
              borderRadius: '8px',
              fontSize: '14px',
            }}
          >
            <option value="todos">Todos los kits</option>
            <option value="predefinidos">Solo predefinidos</option>
            <option value="personalizados">Solo personalizados</option>
          </select>
          <div style={{ display: 'flex', gap: '4px', border: '1px solid #E0E0EE', borderRadius: '8px', padding: '4px' }}>
            <button
              onClick={() => setVista('grid')}
              style={{
                padding: '6px 12px',
                border: 'none',
                background: vista === 'grid' ? '#8B0000' : 'transparent',
                color: vista === 'grid' ? 'white' : '#3A3A52',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <Grid3x3 size={16} />
            </button>
            <button
              onClick={() => setVista('list')}
              style={{
                padding: '6px 12px',
                border: 'none',
                background: vista === 'list' ? '#8B0000' : 'transparent',
                color: vista === 'list' ? 'white' : '#3A3A52',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* ── Grid de Kits ── */}
        {vista === 'grid' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '16px',
          }}>
            {kitsFiltrados.map(kit => (
              <div
                key={kit.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  border: '1px solid #E0E0EE',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                        {kit.nombre}
                      </h3>
                      {kit.predefinido && (
                        <span style={{
                          padding: '2px 8px',
                          backgroundColor: '#00E6FF15',
                          color: '#00E6FF',
                          borderRadius: '4px',
                          fontSize: '10px',
                          fontWeight: 600,
                        }}>
                          Predefinido
                        </span>
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                      {kit.descripcion}
                    </p>
                  </div>
                  {kit.activo ? (
                    <CheckCircle2 size={18} style={{ color: '#00B87A' }} />
                  ) : (
                    <XCircle size={18} style={{ color: '#E53E3E' }} />
                  )}
                </div>

                <div style={{
                  padding: '12px',
                  backgroundColor: '#F7F7FC',
                  borderRadius: '8px',
                  marginBottom: '12px',
                }}>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px' }}>
                    {kit.articulos.length} artículo{kit.articulos.length !== 1 ? 's' : ''}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {kit.articulos.map((item, idx) => (
                      <div key={idx} style={{ fontSize: '13px', color: '#3A3A52' }}>
                        • {item.articulo.nombre} {item.cantidad > 1 && `(x${item.cantidad})`}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  <button
                    onClick={() => {/* TODO: Editar */}}
                    style={{
                      flex: 1,
                      padding: '8px',
                      border: '1px solid #E0E0EE',
                      background: 'white',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                  >
                    <Edit size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    Editar
                  </button>
                  {kit.predefinido && (
                    <button
                      onClick={() => {
                        if (confirm('¿Eliminar este kit predefinido?')) {
                          setKits(prev => prev.filter(k => k.id !== kit.id));
                        }
                      }}
                      style={{
                        padding: '8px',
                        border: 'none',
                        background: 'transparent',
                        borderRadius: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={16} style={{ color: '#E53E3E' }} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ── Lista ── */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {kitsFiltrados.map(kit => (
              <div
                key={kit.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '16px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <GripVertical size={20} style={{ color: '#6B7280', cursor: 'grab' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#111118' }}>
                      {kit.nombre}
                    </h3>
                    {kit.predefinido && (
                      <span style={{
                        padding: '2px 6px',
                        backgroundColor: '#00E6FF15',
                        color: '#00E6FF',
                        borderRadius: '4px',
                        fontSize: '10px',
                        fontWeight: 600,
                      }}>
                        Predefinido
                      </span>
                    )}
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#6B7280' }}>
                    {kit.descripcion} • {kit.articulos.length} artículos
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => {/* TODO: Editar */}}
                    style={{
                      padding: '6px',
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <Edit size={16} style={{ color: '#3A3A52' }} />
                  </button>
                  {kit.predefinido && (
                    <button
                      onClick={() => {
                        if (confirm('¿Eliminar este kit?')) {
                          setKits(prev => prev.filter(k => k.id !== kit.id));
                        }
                      }}
                      style={{
                        padding: '6px',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={16} style={{ color: '#E53E3E' }} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
