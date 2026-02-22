/**
 * MODULE MANIFEST — Sistema de Préstamo Audiovisual
 * ═══════════════════════════════════════════════════
 * Módulos del sistema de préstamo de equipamiento audiovisual
 * Basado en Marketplace Builder - solo módulos necesarios
 */

import type { MainSection } from '../AdminDashboard';

export interface ManifestEntry {
  /** IDs exactos en MODULES_DATA que esta vista cubre (vacío = hub, no mapea nada) */
  checklistIds: string[];
  /** Sección en AdminDashboard / sidebar */
  section: MainSection;
  /** Nombre del archivo de vista (solo informativo) */
  viewFile: string;
  /** true = vista funcional real | false = hub de navegación o placeholder */
  isReal: boolean;
  /** ¿Conecta con Supabase/backend? */
  hasSupabase?: boolean;
  /** Nota descriptiva */
  notes?: string;
}

export const MODULE_MANIFEST: ManifestEntry[] = [

  // ══════════════════════════════════════════════════════
  // ADMIN / SISTEMA BASE
  // ══════════════════════════════════════════════════════
  {
    checklistIds: ['admin-settings'],
    section: 'dashboard',
    viewFile: 'DashboardView.tsx',
    isReal: true,
    notes: 'Dashboard principal con resumen ejecutivo y métricas',
  },
  {
    checklistIds: ['admin-settings'],
    section: 'sistema',
    viewFile: 'SistemaView.tsx',
    isReal: true,
    notes: 'Configuración del sistema — turnos, puntos, penalidades',
  },
  {
    checklistIds: ['admin-users'],
    section: 'departamentos',
    viewFile: 'DepartamentosView.tsx',
    isReal: true,
    notes: 'Gestión de departamentos y categorías del catálogo',
  },
  {
    checklistIds: ['admin-settings'],
    section: 'config-vistas',
    viewFile: 'ConfigVistasPorRolView.tsx',
    isReal: true,
    notes: 'Configuración de vistas por rol (Coordinador, Asistente, Pasante, Usuario, Auditor)',
  },

  // ══════════════════════════════════════════════════════
  // BASE DE PERSONAS
  // ══════════════════════════════════════════════════════
  {
    checklistIds: ['base-personas'],
    section: 'personas',
    viewFile: 'PersonasView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'CRUD completo de personas físicas (usuarios del sistema)',
  },
  {
    checklistIds: ['base-personas'],
    section: 'organizaciones',
    viewFile: 'OrganizacionesView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'CRUD completo de organizaciones (opcional)',
  },

  // ══════════════════════════════════════════════════════
  // CATÁLOGO
  // ══════════════════════════════════════════════════════
  {
    checklistIds: ['prestamo-articulos'],
    section: 'articulos-prestamo',
    viewFile: 'ArticulosPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Catálogo de artículos-tipo y unidades físicas con número de serie, estados y sustitutos',
  },
  {
    checklistIds: ['erp-purchasing'],
    section: 'erp-compras',
    viewFile: 'ERPComprasView.tsx',
    isReal: true,
    notes: 'Compras adaptado: bajas de unidades, órdenes de reposición, ingreso de nuevas unidades',
  },

  // ══════════════════════════════════════════════════════
  // HERRAMIENTAS
  // ══════════════════════════════════════════════════════
  {
    checklistIds: ['tools-library'],
    section: 'biblioteca',
    viewFile: 'BibliotecaWorkspace.tsx',
    isReal: true,
    notes: 'Biblioteca de archivos: manuales, fotos de equipos',
  },
  {
    checklistIds: ['tools-qr'],
    section: 'qr-generator',
    viewFile: 'QrGeneratorView.tsx',
    isReal: true,
    notes: 'Generador QR para etiquetado de unidades físicas por número de serie',
  },
  {
    checklistIds: ['tools-print'],
    section: 'impresion',
    viewFile: 'ImpresionWorkspace.tsx',
    isReal: true,
    notes: 'Impresión: remitos, actas de entrega, fichas de equipo',
  },
  {
    checklistIds: ['tools-gen-docs'],
    section: 'gen-documentos',
    viewFile: 'GenDocumentosWorkspace.tsx',
    isReal: true,
    notes: 'Generador de documentos WYSIWYG: contratos, remitos, actas',
  },

  // ══════════════════════════════════════════════════════
  // SISTEMA DE PRÉSTAMO AUDIOVISUAL
  // ══════════════════════════════════════════════════════
  {
    checklistIds: ['prestamo-proyectos'],
    section: 'proyectos-prestamo',
    viewFile: 'ProyectosPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Lista de proyectos institucionales con cardinal de prioridad. Configurable por Coordinador.',
  },
  {
    checklistIds: ['prestamo-pedidos'],
    section: 'pedidos-prestamo',
    viewFile: 'PedidosPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Flujo completo de pedidos: 5 pasos, estados, aprobación 36hs, reservas blandas/duras',
  },
  {
    checklistIds: ['prestamo-kits'],
    section: 'kits-prestamo',
    viewFile: 'KitsPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Kits predefinidos (plantillas) y armado libre por el usuario con drag & drop',
  },
  {
    checklistIds: ['prestamo-produccion'],
    section: 'produccion-prestamo',
    viewFile: 'ProduccionPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Motor de disponibilidad: evalúa reservas, prioridades, sustitutos y genera respuesta al usuario',
  },
  {
    checklistIds: ['prestamo-calendario'],
    section: 'calendario-prestamo',
    viewFile: 'CalendarioPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Vista global por unidad física. Turnos editables (8-13 entrega, 14-18 recepción). Reservas blandas/duras',
  },
  {
    checklistIds: ['prestamo-notificaciones'],
    section: 'notificaciones-prestamo',
    viewFile: 'NotificacionesPrestamoView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Sistema de notificaciones Mail + WhatsApp con adaptadores intercambiables',
  },
  {
    checklistIds: ['prestamo-foja'],
    section: 'foja-usuario',
    viewFile: 'FojaUsuarioView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Foja de usuario con historial de comportamiento. Solo visible para Coordinador',
  },
  {
    checklistIds: ['prestamo-puntos'],
    section: 'puntos-usuario',
    viewFile: 'PuntosUsuarioView.tsx',
    isReal: true,
    hasSupabase: true,
    notes: 'Sistema de puntos informativo. Coordinador suma/quita puntos arbitrariamente. No bloquea pedidos',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS (consumidos por moduleRegistry y AuditPanel)
// ─────────────────────────────────────────────────────────────────────────────

/** Set de todos los checklistIds cubiertos por vistas reales */
export const REAL_CHECKLIST_IDS = new Set<string>(
  MODULE_MANIFEST.filter(e => e.isReal).flatMap(e => e.checklistIds)
);

/** Map sección → entry del manifest */
export const MANIFEST_BY_SECTION = new Map<MainSection, ManifestEntry>(
  MODULE_MANIFEST.map(e => [e.section, e])
);
