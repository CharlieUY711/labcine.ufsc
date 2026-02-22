// Traducciones para LabCine.UFSC
export type Language = 'es' | 'pt';

export interface Translations {
  // Navegación
  nav: {
    dashboard: string;
    proyectos: string;
    pedidos: string;
    kits: string;
    equipos: string;
    produccion: string;
    departamentos: string;
    usuarios: string;
    herramientas: string;
    compras: string;
    configuracion: string;
  };
  
  // Dashboard
  dashboard: {
    title: string;
    equiposPrestados: string;
    equiposDisponibles: string;
    ingresanHoy: string;
    salenHoy: string;
    prestamosAtrasados: string;
    rankingEquipos: string;
    rankingUsuarios: string;
    rankingProyectos: string;
    promedioDias: string;
    mejorasEficiencia: string;
    graficaMensual: string;
  };
  
  // Equipos
  equipos: {
    title: string;
    subtitulo: string;
    nuevoEquipo: string;
    buscarEquipos: string;
    disponible: string;
    sustitutos: string;
    detalleEquipo: string;
    fabricante: string;
    modelo: string;
    verManual: string;
    especificaciones: string;
    recomendaciones: string;
    unidadesFisicas: string;
    agregarUnidad: string;
    numeroSerie: string;
    comprado: string;
  };
  
  // Pedidos
  pedidos: {
    title: string;
    esperandoDevoluciones: string;
    pedidos: string;
    urgente: string;
    necesita: string;
    diasRestantes: string;
    vencido: string;
    equiposEsperados: string;
    devolucionEsperada: string;
    atrasado: string;
    origen: string;
    verDetalle: string;
  };
  
  // General
  general: {
    cerrar: string;
    guardar: string;
    cancelar: string;
    eliminar: string;
    editar: string;
    nuevo: string;
    buscar: string;
    filtrar: string;
    todos: string;
    ninguno: string;
    si: string;
    no: string;
  };
  
  // Landing Page
  landing: {
    titulo: string;
    subtitulo: string;
    irAlDashboard: string;
    noticias: string;
    calendario: string;
    comunicados: string;
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    nav: {
      dashboard: 'Dashboard',
      proyectos: 'Proyectos',
      pedidos: 'Pedidos',
      kits: 'Kits',
      equipos: 'Equipos',
      produccion: 'Producción',
      departamentos: 'Departamentos',
      usuarios: 'Usuarios',
      herramientas: 'Herramientas',
      compras: 'Compras',
      configuracion: 'Configuración',
    },
    dashboard: {
      title: 'Dashboard',
      equiposPrestados: 'Equipos Prestados',
      equiposDisponibles: 'Equipos Disponibles',
      ingresanHoy: 'Ingresan Hoy',
      salenHoy: 'Salen Hoy',
      prestamosAtrasados: 'Préstamos Atrasados',
      rankingEquipos: 'Ranking de Equipos Más Prestados',
      rankingUsuarios: 'Ranking de Usuarios',
      rankingProyectos: 'Proyectos que Han Insumido Más Equipamiento',
      promedioDias: 'Promedio de Días Prestado por Equipo',
      mejorasEficiencia: 'Análisis de Impacto: Si tuviésemos 3 más de estos equipos',
      graficaMensual: 'Equipos Prestados por Mes',
    },
    equipos: {
      title: 'Catálogo de Equipos',
      subtitulo: 'Equipos-tipo y unidades físicas',
      nuevoEquipo: 'Nuevo Equipo',
      buscarEquipos: 'Buscar equipos...',
      disponible: 'Disponible',
      sustitutos: 'sub',
      detalleEquipo: 'Detalle del Equipo',
      fabricante: 'Fabricante',
      modelo: 'Modelo',
      verManual: 'Ver Manual de Usuario',
      especificaciones: 'Especificaciones Técnicas',
      recomendaciones: 'Recomendaciones de Uso',
      unidadesFisicas: 'Unidades Físicas',
      agregarUnidad: 'Agregar Unidad',
      numeroSerie: 'Número de Serie',
      comprado: 'Comprado',
    },
    pedidos: {
      title: 'Pedidos',
      esperandoDevoluciones: 'Pedidos Esperando Devoluciones para Salir',
      pedidos: 'pedidos',
      urgente: 'Urgente',
      necesita: 'Necesita',
      diasRestantes: 'día(s) restante(s)',
      vencido: '¡Vencido!',
      equiposEsperados: 'Equipos esperados',
      devolucionEsperada: 'Devolución esperada',
      atrasado: 'Atrasado',
      origen: 'Origen',
      verDetalle: 'Ver Detalle',
    },
    general: {
      cerrar: 'Cerrar',
      guardar: 'Guardar',
      cancelar: 'Cancelar',
      eliminar: 'Eliminar',
      editar: 'Editar',
      nuevo: 'Nuevo',
      buscar: 'Buscar',
      filtrar: 'Filtrar',
      todos: 'Todos',
      ninguno: 'Ninguno',
      si: 'Sí',
      no: 'No',
    },
    landing: {
      titulo: 'LabCine.UFSC',
      subtitulo: 'Sistema de Préstamo de Equipamiento Audiovisual',
      irAlDashboard: 'Ir al Dashboard',
      noticias: 'Noticias',
      calendario: 'Calendario',
      comunicados: 'Comunicados',
    },
  },
  pt: {
    nav: {
      dashboard: 'Painel',
      proyectos: 'Projetos',
      pedidos: 'Pedidos',
      kits: 'Kits',
      equipos: 'Equipamentos',
      produccion: 'Produção',
      departamentos: 'Departamentos',
      usuarios: 'Usuários',
      herramientas: 'Ferramentas',
      compras: 'Compras',
      configuracion: 'Configuração',
    },
    dashboard: {
      title: 'Painel',
      equiposPrestados: 'Equipamentos Emprestados',
      equiposDisponibles: 'Equipamentos Disponíveis',
      ingresanHoy: 'Entram Hoje',
      salenHoy: 'Saem Hoje',
      prestamosAtrasados: 'Empréstimos Atrasados',
      rankingEquipos: 'Ranking de Equipamentos Mais Emprestados',
      rankingUsuarios: 'Ranking de Usuários',
      rankingProyectos: 'Projetos que Consumiram Mais Equipamentos',
      promedioDias: 'Média de Dias Emprestados por Equipamento',
      mejorasEficiencia: 'Análise de Impacto: Se tivéssemos 3 a mais destes equipamentos',
      graficaMensual: 'Equipamentos Emprestados por Mês',
    },
    equipos: {
      title: 'Catálogo de Equipamentos',
      subtitulo: 'Equipamentos-tipo e unidades físicas',
      nuevoEquipo: 'Novo Equipamento',
      buscarEquipos: 'Buscar equipamentos...',
      disponible: 'Disponível',
      sustitutos: 'sub',
      detalleEquipo: 'Detalhes do Equipamento',
      fabricante: 'Fabricante',
      modelo: 'Modelo',
      verManual: 'Ver Manual do Usuário',
      especificaciones: 'Especificações Técnicas',
      recomendaciones: 'Recomendações de Uso',
      unidadesFisicas: 'Unidades Físicas',
      agregarUnidad: 'Adicionar Unidade',
      numeroSerie: 'Número de Série',
      comprado: 'Comprado',
    },
    pedidos: {
      title: 'Pedidos',
      esperandoDevoluciones: 'Pedidos Aguardando Devoluções para Sair',
      pedidos: 'pedidos',
      urgente: 'Urgente',
      necesita: 'Precisa',
      diasRestantes: 'dia(s) restante(s)',
      vencido: 'Vencido!',
      equiposEsperados: 'Equipamentos esperados',
      devolucionEsperada: 'Devolução esperada',
      atrasado: 'Atrasado',
      origen: 'Origem',
      verDetalle: 'Ver Detalhes',
    },
    general: {
      cerrar: 'Fechar',
      guardar: 'Salvar',
      cancelar: 'Cancelar',
      eliminar: 'Excluir',
      editar: 'Editar',
      nuevo: 'Novo',
      buscar: 'Buscar',
      filtrar: 'Filtrar',
      todos: 'Todos',
      ninguno: 'Nenhum',
      si: 'Sim',
      no: 'Não',
    },
    landing: {
      titulo: 'LabCine.UFSC',
      subtitulo: 'Sistema de Empréstimo de Equipamentos Audiovisuais',
      irAlDashboard: 'Ir ao Painel',
      noticias: 'Notícias',
      calendario: 'Calendário',
      comunicados: 'Comunicados',
    },
  },
};
