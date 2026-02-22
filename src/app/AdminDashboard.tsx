/* =====================================================
   Sistema de Préstamo Audiovisual
   AdminDashboard — Shell Principal
   ===================================================== */

import React, { useState } from 'react';
import { AdminSidebar }       from './components/admin/AdminSidebar';
import { DashboardView }      from './components/admin/views/DashboardView';
import { SistemaView }        from './components/admin/views/SistemaView';
import { DepartamentosView }  from './components/admin/views/DepartamentosView';
import { PersonasView }       from './components/admin/views/PersonasView';
import { OrganizacionesView } from './components/admin/views/OrganizacionesView';
import { ConfigVistasPorRolView } from './components/admin/views/ConfigVistasPorRolView';
import { BibliotecaWorkspace } from './components/admin/views/BibliotecaWorkspace';
import { QrGeneratorView }    from './components/admin/views/QrGeneratorView';
import { ImpresionWorkspace } from './components/admin/views/ImpresionWorkspace';
import { OCRWorkspace }       from './components/admin/views/OCRWorkspace';
import { CargaMasivaView }    from './components/admin/views/CargaMasivaView';
import { GenDocumentosWorkspace } from './components/admin/views/GenDocumentosWorkspace';
import { EditorImagenesWorkspace } from './components/admin/views/EditorImagenesWorkspace';
import { HerramientasHubView } from './components/admin/views/HerramientasHubView';
import { ERPComprasView }     from './components/admin/views/ERPComprasView';
// ── Sistema de Préstamo Audiovisual ─────────────────────────────────────────────
import { ProyectosPrestamoView }       from './components/admin/views/ProyectosPrestamoView';
import { PedidosPrestamoView }         from './components/admin/views/PedidosPrestamoView';
import { KitsPrestamoView }            from './components/admin/views/KitsPrestamoView';
import { ArticulosPrestamoView }       from './components/admin/views/ArticulosPrestamoView';
import { ProduccionPrestamoView }       from './components/admin/views/ProduccionPrestamoView';
import { CalendarioPrestamoView }      from './components/admin/views/CalendarioPrestamoView';
import { NotificacionesPrestamoView }  from './components/admin/views/NotificacionesPrestamoView';
import { FojaUsuarioView }              from './components/admin/views/FojaUsuarioView';
import { PuntosUsuarioView }            from './components/admin/views/PuntosUsuarioView';
import { Toaster } from 'sonner';

export type MainSection =
  | 'dashboard'
  | 'sistema'
  | 'departamentos'
  | 'personas'
  | 'organizaciones'
  | 'config-vistas'
  | 'herramientas'
  | 'biblioteca'
  | 'qr-generator'
  | 'impresion'
  | 'ocr'
  | 'carga-masiva'
  | 'gen-documentos'
  | 'editor-imagenes'
  | 'erp-compras'
  // ── Sistema de Préstamo Audiovisual ───────────────────────────────────────────
  | 'proyectos-prestamo'
  | 'pedidos-prestamo'
  | 'kits-prestamo'
  | 'articulos-prestamo'
  | 'produccion-prestamo'
  | 'calendario-prestamo'
  | 'notificaciones-prestamo'
  | 'foja-usuario'
  | 'puntos-usuario';

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<MainSection>('dashboard');
  const nav = (s: MainSection) => setActiveSection(s);

  return (
    <>
      <Toaster position="top-right" richColors />
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#F8F9FA', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif' }}>
        <AdminSidebar activeSection={activeSection} onNavigate={nav} />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
          {/* ── Sistema Base ── */}
          {activeSection === 'dashboard'       && <DashboardView      onNavigate={nav} />}
          {activeSection === 'sistema'         && <SistemaView        onNavigate={nav} />}
          {activeSection === 'departamentos'   && <DepartamentosView  onNavigate={nav} />}
          {activeSection === 'personas'        && <PersonasView       onNavigate={nav} />}
          {activeSection === 'organizaciones' && <OrganizacionesView onNavigate={nav} />}
          {activeSection === 'config-vistas'   && <ConfigVistasPorRolView onNavigate={nav} />}
          
          {/* ── Herramientas ── */}
          {activeSection === 'herramientas'    && <HerramientasHubView onNavigate={nav} />}
          {activeSection === 'biblioteca'      && <BibliotecaWorkspace onNavigate={nav} />}
          {activeSection === 'qr-generator'    && <QrGeneratorView    onNavigate={nav} />}
          {activeSection === 'impresion'       && <ImpresionWorkspace onNavigate={nav} />}
          {activeSection === 'ocr'             && <OCRWorkspace        onNavigate={nav} />}
          {activeSection === 'carga-masiva'    && <CargaMasivaView    onNavigate={nav} />}
          {activeSection === 'gen-documentos'  && <GenDocumentosWorkspace onNavigate={nav} />}
          {activeSection === 'editor-imagenes' && <EditorImagenesWorkspace onNavigate={nav} />}
          
          {/* ── Catálogo ── */}
          {activeSection === 'erp-compras'     && <ERPComprasView     onNavigate={nav} />}
          
          {/* ── Sistema de Préstamo Audiovisual ── */}
          {activeSection === 'proyectos-prestamo'     && <ProyectosPrestamoView      onNavigate={nav} />}
          {activeSection === 'pedidos-prestamo'       && <PedidosPrestamoView        onNavigate={nav} />}
          {activeSection === 'kits-prestamo'          && <KitsPrestamoView           onNavigate={nav} />}
          {activeSection === 'articulos-prestamo'     && <ArticulosPrestamoView      onNavigate={nav} />}
          {activeSection === 'produccion-prestamo'    && <ProduccionPrestamoView     onNavigate={nav} />}
          {activeSection === 'calendario-prestamo'    && <CalendarioPrestamoView     onNavigate={nav} />}
          {activeSection === 'notificaciones-prestamo' && <NotificacionesPrestamoView onNavigate={nav} />}
          {activeSection === 'foja-usuario'           && <FojaUsuarioView            onNavigate={nav} />}
          {activeSection === 'puntos-usuario'         && <PuntosUsuarioView          onNavigate={nav} />}
        </main>
      </div>
    </>
  );
}
