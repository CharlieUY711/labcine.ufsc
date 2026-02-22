/* =====================================================
   AdminSidebar — navegación plana, sin sub-menús, sin scroll
   ===================================================== */
import React from 'react';
import {
  LayoutDashboard, Wrench, Database, Monitor, Sparkles,
  Package, Users, Settings, FolderOpen, ShoppingCart,
  Building2, ExternalLink,
} from 'lucide-react';
import type { MainSection } from '../../AdminDashboard';
import { useI18n } from '../../utils/i18n/context';

const RED_BLOOD = '#8B0000'; // Rojo sangre
const ACTIVE_BG = 'rgba(255,255,255,0.22)';
const HOVER_BG  = 'rgba(255,255,255,0.12)';

interface NavItem {
  id: MainSection;
  icon: React.ElementType;
  labelKey: keyof typeof import('../../utils/i18n/translations').translations.es.nav;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',           icon: LayoutDashboard, labelKey: 'dashboard'           },
  { id: 'proyectos-prestamo',  icon: FolderOpen,      labelKey: 'proyectos'           },
  { id: 'pedidos-prestamo',    icon: ShoppingCart,    labelKey: 'pedidos'             },
  { id: 'kits-prestamo',       icon: Package,         labelKey: 'kits'                },
  { id: 'articulos-prestamo',  icon: Database,        labelKey: 'equipos'             },
  { id: 'produccion-prestamo', icon: Cpu,            labelKey: 'produccion'           },
  { id: 'departamentos',       icon: Building2,       labelKey: 'departamentos'       },
  { id: 'personas',            icon: Users,           labelKey: 'usuarios'           },
  { id: 'herramientas',        icon: Wrench,          labelKey: 'herramientas'       },
  { id: 'erp-compras',         icon: Database,        labelKey: 'compras'            },
  { id: 'sistema',             icon: Settings,          labelKey: 'configuracion'      },
];

interface Props {
  activeSection: MainSection;
  onNavigate: (section: MainSection) => void;
}

export function AdminSidebar({ activeSection, onNavigate }: Props) {
  const { t, language, setLanguage } = useI18n();
  
  /* resolve which top-level hub "owns" the current section */
  const activeHub = (NAV_ITEMS.find(n => n.id === activeSection)?.id ?? activeSection) as MainSection;

  return (
    <aside
      style={{
        width: '240px',
        backgroundColor: RED_BLOOD,
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        boxShadow: '2px 0 8px rgba(0,0,0,0.2)',
        zIndex: 1000,
      }}
    >
      {/* ── Logo ── */}
      <div style={{
        height: '88px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        borderBottom: '1px solid rgba(255,255,255,0.18)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'inline-flex', flexDirection: 'column' }}>
          <span style={{
            color: '#fff',
            fontWeight: '600',
            fontSize: '1.7rem',
            lineHeight: 1,
            textAlign: 'justify',
            textAlignLast: 'justify',
          }}>
            LabCine.UFSC
          </span>
          <p style={{
            color: '#fff',
            fontSize: '0.64rem',
            margin: '0',
            letterSpacing: '0.08em',
            textTransform: 'none',
            fontWeight: '500',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}>
            by Guel
          </p>
        </div>
      </div>

      {/* ── User ── */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.18)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <div style={{
            width: '34px', height: '34px', borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.28)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: '800', fontSize: '0.78rem',
            flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)',
          }}>
            GV
          </div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '600', color: '#fff', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              Gabriel Varalla
            </p>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              Coordinador
            </p>
          </div>
        </div>
      </div>

      {/* ── Selector de Idioma ── */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.18)', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setLanguage('es')}
            style={{
              flex: 1,
              padding: '6px 8px',
              borderRadius: '6px',
              border: `2px solid ${language === 'es' ? '#fff' : 'rgba(255,255,255,0.3)'}`,
              backgroundColor: language === 'es' ? 'rgba(255,255,255,0.2)' : 'transparent',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: language === 'es' ? '700' : '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              if (language !== 'es') {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (language !== 'es') {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '1rem' }}>🇺🇾</span>
            <span>ES</span>
          </button>
          <button
            onClick={() => setLanguage('pt')}
            style={{
              flex: 1,
              padding: '6px 8px',
              borderRadius: '6px',
              border: `2px solid ${language === 'pt' ? '#fff' : 'rgba(255,255,255,0.3)'}`,
              backgroundColor: language === 'pt' ? 'rgba(255,255,255,0.2)' : 'transparent',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: language === 'pt' ? '700' : '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              transition: 'all 0.15s',
            }}
            onMouseEnter={(e) => {
              if (language !== 'pt') {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }
            }}
            onMouseLeave={(e) => {
              if (language !== 'pt') {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '1rem' }}>🇧🇷</span>
            <span>PT</span>
          </button>
        </div>
      </div>

      {/* ── Nav Items ── */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
        {NAV_ITEMS.map(item => {
          const isActive = activeSection === item.id || activeHub === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 16px',
                margin: '4px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                backgroundColor: isActive ? ACTIVE_BG : 'transparent',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = isActive ? ACTIVE_BG : HOVER_BG}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = isActive ? ACTIVE_BG : 'transparent'}
            >
              <item.icon size={18} color="#fff" strokeWidth={2} />
              <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#fff' }}>{t.nav[item.labelKey]}</span>
            </div>
          );
        })}
      </nav>

      {/* ── Tip del día ── */}
      <div style={{
        padding: '16px',
        margin: '12px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        border: '1px solid rgba(255,255,255,0.15)',
        flexShrink: 0,
      }}>
        <p style={{ margin: '0 0 8px', fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}>
          Tip del día
        </p>
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.5 }}>
          Utiliza el módulo de "Producción" para prever conflictos de disponibilidad y sugerir sustitutos.
        </p>
      </div>

      {/* ── Footer ── */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid rgba(255,255,255,0.18)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)' }}>v1.0.0</span>
        <a
          href="https://github.com/CharlieUY711/labcine.ufsc"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.68rem',
            color: 'rgba(255,255,255,0.6)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          GitHub <ExternalLink size={13} />
        </a>
      </div>
    </aside>
  );
}
