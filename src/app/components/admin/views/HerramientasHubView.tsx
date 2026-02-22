/* =====================================================
   Herramientas Hub — Centro de Herramientas
   Agrupa todas las herramientas del sistema
   ===================================================== */
import React from 'react';
import {
  Book, QrCode, Printer, ScanLine, Upload, FileText, Image,
  Wrench,
} from 'lucide-react';
import type { MainSection } from '../../../AdminDashboard';
import { useI18n } from '../../../utils/i18n/context';

const RED_BLOOD = '#8B0000';

interface Herramienta {
  id: MainSection;
  icon: React.ElementType;
  label: string;
  descripcion: string;
  color: string;
}

interface Props {
  onNavigate: (section: MainSection) => void;
}

export function HerramientasHubView({ onNavigate }: Props) {
  const { t, language } = useI18n();

  const herramientas: Herramienta[] = [
    {
      id: 'biblioteca',
      icon: Book,
      label: language === 'es' ? 'Biblioteca' : 'Biblioteca',
      descripcion: language === 'es' 
        ? 'Repositorio de archivos, manuales y recursos'
        : 'Repositório de arquivos, manuais e recursos',
      color: '#3B82F6',
    },
    {
      id: 'qr-generator',
      icon: QrCode,
      label: language === 'es' ? 'Generador QR' : 'Gerador QR',
      descripcion: language === 'es'
        ? 'Genera códigos QR para etiquetado de equipos'
        : 'Gera códigos QR para etiquetagem de equipamentos',
      color: '#8B5CF6',
    },
    {
      id: 'gen-documentos',
      icon: FileText,
      label: language === 'es' ? 'Generador de Documentos' : 'Gerador de Documentos',
      descripcion: language === 'es'
        ? 'Crea documentos WYSIWYG: contratos, remitos, actas'
        : 'Cria documentos WYSIWYG: contratos, recibos, atas',
      color: '#10B981',
    },
    {
      id: 'editor-imagenes',
      icon: Image,
      label: language === 'es' ? 'Editor de Imágenes' : 'Editor de Imagens',
      descripcion: language === 'es'
        ? 'Edita y procesa imágenes de equipos'
        : 'Edita e processa imagens de equipamentos',
      color: '#EC4899',
    },
    {
      id: 'ocr',
      icon: ScanLine,
      label: 'OCR',
      descripcion: language === 'es'
        ? 'Reconocimiento óptico de caracteres'
        : 'Reconhecimento óptico de caracteres',
      color: '#F59E0B',
    },
    {
      id: 'carga-masiva',
      icon: Upload,
      label: language === 'es' ? 'Carga Masiva' : 'Carga em Massa',
      descripcion: language === 'es'
        ? 'Carga masiva de equipos e imágenes'
        : 'Carga em massa de equipamentos e imagens',
      color: '#14B8A6',
    },
    {
      id: 'impresion',
      icon: Printer,
      label: language === 'es' ? 'Impresión' : 'Impressão',
      descripcion: language === 'es'
        ? 'Imprime remitos, actas y fichas de equipo'
        : 'Imprime recibos, atas e fichas de equipamento',
      color: RED_BLOOD,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      {/* ── Header ── */}
      <div style={{
        backgroundColor: '#fff',
        borderBottom: '1px solid #E9ECEF',
        padding: '18px 28px',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: `linear-gradient(135deg, ${RED_BLOOD} 0%, #a00000 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Wrench size={18} color="#fff" strokeWidth={2.4} />
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '1.25rem',
              fontWeight: '800',
              color: '#1A1A2E',
              lineHeight: 1.2,
            }}>
              {language === 'es' ? 'Herramientas' : 'Ferramentas'}
            </h1>
            <p style={{
              margin: '3px 0 0',
              fontSize: '0.8rem',
              color: '#6C757D',
            }}>
              {language === 'es' 
                ? 'Centro de herramientas y utilidades del sistema'
                : 'Centro de ferramentas e utilitários do sistema'
              }
            </p>
          </div>
        </div>
      </div>

      {/* ── Grid de Herramientas ── */}
      <div style={{ flex: 1, padding: '28px', overflowY: 'auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
        }}>
          {herramientas.map(herramienta => {
            const Icon = herramienta.icon;
            return (
              <div
                key={herramienta.id}
                onClick={() => onNavigate(herramienta.id)}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '24px',
                  border: '1px solid #E5E7EB',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: `${herramienta.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <Icon size={24} color={herramienta.color} />
                </div>
                <h3 style={{
                  margin: '0 0 8px 0',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#111827',
                }}>
                  {herramienta.label}
                </h3>
                <p style={{
                  margin: 0,
                  fontSize: '0.85rem',
                  color: '#6B7280',
                  lineHeight: 1.5,
                }}>
                  {herramienta.descripcion}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
