/* =====================================================
   Sistema de Préstamo Audiovisual
   Proyectos — Lista Ponderada con Cardinal de Prioridad
   ===================================================== */
import React, { useState } from 'react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import {
  FolderOpen, Plus, Edit, Trash2, ArrowUp, ArrowDown,
  Calendar, Users, Target, AlertCircle, CheckCircle2,
} from 'lucide-react';

interface Props { onNavigate: (section: MainSection) => void; }

interface Proyecto {
  id: string;
  nombre: string;
  cardinal: number; // Número más bajo = mayor prioridad
  plazoMaximoDias: number | null;
  descripcion: string;
  activo: boolean;
  usuariosHabilitados: number;
}

/* ── Mock data ─────────────────────────────────────── */
const PROYECTOS_MOCK: Proyecto[] = [
  {
    id: '1',
    nombre: 'Producción Documental',
    cardinal: 1,
    plazoMaximoDias: 14,
    descripcion: 'Proyectos de documentales institucionales',
    activo: true,
    usuariosHabilitados: 12,
  },
  {
    id: '2',
    nombre: 'Eventos Institucionales',
    cardinal: 2,
    plazoMaximoDias: 7,
    descripcion: 'Grabación de eventos y ceremonias',
    activo: true,
    usuariosHabilitados: 8,
  },
  {
    id: '3',
    nombre: 'Clases y Talleres',
    cardinal: 3,
    plazoMaximoDias: 3,
    descripcion: 'Material para clases presenciales',
    activo: true,
    usuariosHabilitados: 25,
  },
];

export function ProyectosPrestamoView({ onNavigate }: Props) {
  const [proyectos, setProyectos] = useState<Proyecto[]>(PROYECTOS_MOCK);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Proyecto | null>(null);

  const handleReorder = (id: string, direction: 'up' | 'down') => {
    setProyectos(prev => {
      const index = prev.findIndex(p => p.id === id);
      if (index === -1) return prev;
      if (direction === 'up' && index === 0) return prev;
      if (direction === 'down' && index === prev.length - 1) return prev;

      const newProyectos = [...prev];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      [newProyectos[index], newProyectos[newIndex]] = [newProyectos[newIndex], newProyectos[index]];
      
      // Actualizar cardinales
      newProyectos.forEach((p, i) => {
        p.cardinal = i + 1;
      });
      
      return newProyectos;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title="Proyectos Institucionales"
        subtitle="Lista ponderada con cardinal de prioridad"
        icon={FolderOpen}
        actions={[
          {
            label: 'Nuevo Proyecto',
            onClick: () => {
              setEditing(null);
              setShowModal(true);
            },
            primary: true,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}>
          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <AlertCircle size={20} style={{ color: '#F59E0B' }} />
            <span style={{ fontSize: '14px', color: '#3A3A52' }}>
              El cardinal más bajo tiene mayor prioridad. En caso de conflicto, se prioriza el proyecto con cardinal menor.
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {proyectos
              .sort((a, b) => a.cardinal - b.cardinal)
              .map((proyecto, index) => (
                <div
                  key={proyecto.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px',
                    backgroundColor: '#F7F7FC',
                    borderRadius: '8px',
                    border: '1px solid #E0E0EE',
                  }}
                >
                  {/* Controles de orden */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <button
                      onClick={() => handleReorder(proyecto.id, 'up')}
                      disabled={index === 0}
                      style={{
                        padding: '4px',
                        border: 'none',
                        background: 'transparent',
                        cursor: index === 0 ? 'not-allowed' : 'pointer',
                        opacity: index === 0 ? 0.3 : 1,
                      }}
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      onClick={() => handleReorder(proyecto.id, 'down')}
                      disabled={index === proyectos.length - 1}
                      style={{
                        padding: '4px',
                        border: 'none',
                        background: 'transparent',
                        cursor: index === proyectos.length - 1 ? 'not-allowed' : 'pointer',
                        opacity: index === proyectos.length - 1 ? 0.3 : 1,
                      }}
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>

                  {/* Cardinal badge */}
                  <div style={{
                    minWidth: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: proyecto.cardinal === 1 ? '#8B0000' : '#00E6FF',
                    color: 'white',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '18px',
                  }}>
                    {proyecto.cardinal}
                  </div>

                  {/* Información del proyecto */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                        {proyecto.nombre}
                      </h3>
                      {proyecto.activo ? (
                        <CheckCircle2 size={16} style={{ color: '#00B87A' }} />
                      ) : (
                        <AlertCircle size={16} style={{ color: '#E53E3E' }} />
                      )}
                    </div>
                    <p style={{ margin: 0, fontSize: '14px', color: '#3A3A52', marginBottom: '8px' }}>
                      {proyecto.descripcion}
                    </p>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#3A3A52' }}>
                      {proyecto.plazoMaximoDias && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={14} />
                          <span>Plazo máximo: {proyecto.plazoMaximoDias} días</span>
                        </div>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Users size={14} />
                        <span>{proyecto.usuariosHabilitados} usuarios habilitados</span>
                      </div>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => {
                        setEditing(proyecto);
                        setShowModal(true);
                      }}
                      style={{
                        padding: '8px',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        borderRadius: '6px',
                      }}
                    >
                      <Edit size={18} style={{ color: '#3A3A52' }} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('¿Eliminar este proyecto?')) {
                          setProyectos(prev => prev.filter(p => p.id !== proyecto.id));
                        }
                      }}
                      style={{
                        padding: '8px',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        borderRadius: '6px',
                      }}
                    >
                      <Trash2 size={18} style={{ color: '#E53E3E' }} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
