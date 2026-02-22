/* =====================================================
   Sistema de Préstamo Audiovisual
   Equipos — Catálogo con estructura de dos capas
   ===================================================== */
import React, { useState } from 'react';
import {
  Package, Plus, Edit, Trash2, Search, QrCode, CheckCircle2,
  XCircle, AlertCircle, Clock, RotateCcw, Truck, ExternalLink,
} from 'lucide-react';
import { OrangeHeader } from '../OrangeHeader';
import type { MainSection } from '../../../AdminDashboard';
import { useI18n } from '../../../utils/i18n/context';

interface Props { onNavigate: (section: MainSection) => void; }

type EstadoUnidad = 
  | 'disponible'
  | 'reservado-blando'
  | 'reservado-duro'
  | 'en-prestamo'
  | 'en-mantenimiento'
  | 'baja';

interface UnidadFisica {
  id: string;
  numeroSerie: string;
  fechaCompra: string;
  proveedor: string;
  estado: EstadoUnidad;
  equipoTipoId: string;
}

interface EquipoTipo {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  departamento: string;
  sustitutos: string[]; // IDs de equipos sustitutos
  unidadesFisicas: UnidadFisica[];
  especificaciones?: Record<string, string>;
  imagen?: string; // URL de la imagen del equipo
  manualUrl?: string; // URL del manual de usuario
  recomendaciones?: string[]; // Recomendaciones de uso
  fabricante?: string; // Nombre del fabricante
  modelo?: string; // Modelo específico
}

const ESTADO_CONFIG: Record<EstadoUnidad, { label: string; color: string; icon: any }> = {
  'disponible': { label: 'Disponible', color: '#00B87A', icon: CheckCircle2 },
  'reservado-blando': { label: 'Reservado (Blando)', color: '#F59E0B', icon: Clock },
  'reservado-duro': { label: 'Reservado (Duro)', color: '#3B82F6', icon: Clock },
  'en-prestamo': { label: 'En Préstamo', color: '#00E6FF', icon: Truck },
  'en-mantenimiento': { label: 'En Mantenimiento', color: '#F59E0B', icon: RotateCcw },
  'baja': { label: 'Baja', color: '#E53E3E', icon: XCircle },
};

/* ── Mock data ─────────────────────────────────────── */
const EQUIPOS_MOCK: EquipoTipo[] = [
  {
    id: '1',
    nombre: 'Cámara Sony FX3',
    descripcion: 'Cámara de cine profesional 4K con sensor Full Frame CMOS de 35mm. Ideal para documentales, cortometrajes y producciones independientes.',
    categoria: 'Cámaras',
    departamento: 'Video',
    sustitutos: ['2', '3'],
    fabricante: 'Sony',
    modelo: 'ILME-FX3',
    imagen: 'https://www.sony.com/image/8c0a5b3e5b5a5b5a5b5a5b5a5b5a5b5a?fmt=pjpeg&wid=1200&hei=800',
    manualUrl: 'https://www.sony.com/electronics/support/cameras-camcorders/ilce-fx3-series/ilce-fx3/manuals',
    recomendaciones: [
      'Usar tarjetas SDXC UHS-II para grabación 4K sin interrupciones',
      'Recomendado usar baterías NP-FZ100 originales para máximo rendimiento',
      'Para exteriores, usar filtro ND variable para control de exposición',
      'Configurar S-Log3 para máximo rango dinámico en post-producción',
      'Mantener firmware actualizado para mejor estabilidad',
    ],
    unidadesFisicas: [
      {
        id: 'u1',
        numeroSerie: 'SN-FX3-001',
        fechaCompra: '2024-01-15',
        proveedor: 'Sony Argentina',
        estado: 'disponible',
        equipoTipoId: '1',
      },
      {
        id: 'u2',
        numeroSerie: 'SN-FX3-002',
        fechaCompra: '2024-03-20',
        proveedor: 'Sony Argentina',
        estado: 'en-prestamo',
        equipoTipoId: '1',
      },
      {
        id: 'u3',
        numeroSerie: 'SN-FX3-003',
        fechaCompra: '2024-06-10',
        proveedor: 'Sony Argentina',
        estado: 'en-mantenimiento',
        equipoTipoId: '1',
      },
    ],
    especificaciones: {
      'Resolución Máxima': '4K UHD (3840x2160) a 120fps',
      'Sensor': 'Full Frame CMOS 35.9 x 23.9mm',
      'ISO Nativo': 'ISO 80-102400 (expandible)',
      'Grabación': 'XAVC S-I 4K, XAVC S 4K/HD',
      'Peso': '715g (solo cuerpo)',
      'Dimensiones': '129.7 x 77.8 x 84.5 mm',
      'Batería': 'NP-FZ100',
      'Conectividad': 'USB-C, HDMI, Wi-Fi, Bluetooth',
    },
  },
  {
    id: '2',
    nombre: 'Cámara Canon EOS R5',
    descripcion: 'Cámara mirrorless profesional con grabación 8K RAW interna. Ideal para producciones de alta calidad y post-producción exigente.',
    categoria: 'Cámaras',
    departamento: 'Video',
    sustitutos: ['1', '3'],
    fabricante: 'Canon',
    modelo: 'EOS R5',
    imagen: 'https://www.canon.com/content/dam/canon/latam/products/cameras/eos-r5/images/eos-r5-hero.jpg',
    manualUrl: 'https://www.canon.com/support/product/eos-r5',
    recomendaciones: [
      'Usar tarjetas CFexpress para grabación 8K sin limitaciones',
      'Recomendado usar baterías LP-E6NH para máximo rendimiento',
      'Para grabación 8K prolongada, usar disipador de calor externo',
      'Configurar C-Log3 para máximo rango dinámico',
      'Mantener firmware actualizado para mejor estabilidad térmica',
      'Usar lentes RF para mejor estabilización y autofoco',
    ],
    unidadesFisicas: [
      {
        id: 'u4',
        numeroSerie: 'SN-R5-001',
        fechaCompra: '2024-02-01',
        proveedor: 'Canon Argentina',
        estado: 'disponible',
        equipoTipoId: '2',
      },
      {
        id: 'u5',
        numeroSerie: 'SN-R5-002',
        fechaCompra: '2024-04-15',
        proveedor: 'Canon Argentina',
        estado: 'reservado-duro',
        equipoTipoId: '2',
      },
    ],
    especificaciones: {
      'Resolución Máxima': '8K RAW (8192x4320) a 30fps, 4K a 120fps',
      'Sensor': 'Full Frame CMOS 36 x 24mm, 45MP',
      'ISO Nativo': 'ISO 100-51200 (expandible 50-102400)',
      'Grabación': 'RAW, MP4 (H.265/H.264)',
      'Peso': '650g (solo cuerpo)',
      'Dimensiones': '138.5 x 97.5 x 88.0 mm',
      'Batería': 'LP-E6NH',
      'Conectividad': 'USB-C, HDMI, Wi-Fi, Bluetooth',
      'Estabilización': 'IBIS 5 ejes hasta 8 stops',
    },
  },
  {
    id: '3',
    nombre: 'Cámara Blackmagic Pocket Cinema 6K',
    descripcion: 'Cámara de cine compacta con grabación RAW interna. Ideal para producciones cinematográficas con máxima calidad de imagen y flexibilidad en post-producción.',
    categoria: 'Cámaras',
    departamento: 'Video',
    sustitutos: ['1', '2'],
    fabricante: 'Blackmagic Design',
    modelo: 'Pocket Cinema Camera 6K',
    imagen: 'https://www.blackmagicdesign.com/media/repository/images/products/pocketcinemacamera6k/hero/pocket-cinema-camera-6k-hero.jpg',
    manualUrl: 'https://www.blackmagicdesign.com/support/family/cinema-cameras',
    recomendaciones: [
      'Usar tarjetas CFast 2.0 o SSD externa para grabación RAW',
      'Recomendado usar baterías Canon LP-E6 para máximo rendimiento',
      'Para exteriores, usar filtro ND variable para control de exposición',
      'Configurar Blackmagic RAW para mejor calidad y menor tamaño de archivo',
      'Usar lentes EF para mejor compatibilidad',
      'Mantener firmware actualizado para nuevas funciones',
    ],
    unidadesFisicas: [
      {
        id: 'u6',
        numeroSerie: 'SN-BMP6K-001',
        fechaCompra: '2024-03-10',
        proveedor: 'Blackmagic Design',
        estado: 'disponible',
        equipoTipoId: '3',
      },
    ],
    especificaciones: {
      'Resolución Máxima': '6K (6144x3456) a 50fps, 4K a 60fps',
      'Sensor': 'Super 35 HDR, 23.10 x 12.99mm',
      'ISO Nativo': 'ISO 400 (expandible 100-25600)',
      'Grabación': 'Blackmagic RAW, ProRes, H.264',
      'Peso': '900g (solo cuerpo)',
      'Dimensiones': '178.5 x 96 x 94mm',
      'Batería': 'Canon LP-E6',
      'Conectividad': 'USB-C, HDMI, Mini XLR, 3.5mm audio',
      'Pantalla': '5 pulgadas táctil',
    },
  },
  {
    id: '4',
    nombre: 'Micrófono Rode NTG5',
    descripcion: 'Micrófono de cañón supercardioide profesional diseñado para video y cine. Excelente rechazo de ruido de fondo y captura direccional precisa.',
    categoria: 'Audio',
    departamento: 'Audio',
    sustitutos: ['5', '6'],
    fabricante: 'Rode',
    modelo: 'NTG5',
    imagen: 'https://cdn.rode.com/images/db/2/1920/1920/ntg5-product-shot-01.jpg',
    manualUrl: 'https://rode.com/en/support/ntg5',
    recomendaciones: [
      'Usar con shock mount para reducir ruido de manipulación',
      'Posicionar a 30-60cm del sujeto para mejor captura',
      'Usar con deadcat en exteriores para reducir ruido de viento',
      'Verificar nivel de batería antes de cada uso',
      'Mantener limpio el protector de viento',
      'Usar con preamplificador para máximo nivel de señal',
    ],
    unidadesFisicas: [
      {
        id: 'u7',
        numeroSerie: 'SN-NTG5-001',
        fechaCompra: '2024-01-20',
        proveedor: 'Rode Microphones',
        estado: 'disponible',
        equipoTipoId: '4',
      },
      {
        id: 'u8',
        numeroSerie: 'SN-NTG5-002',
        fechaCompra: '2024-02-15',
        proveedor: 'Rode Microphones',
        estado: 'en-prestamo',
        equipoTipoId: '4',
      },
      {
        id: 'u9',
        numeroSerie: 'SN-NTG5-003',
        fechaCompra: '2024-05-01',
        proveedor: 'Rode Microphones',
        estado: 'disponible',
        equipoTipoId: '4',
      },
    ],
    especificaciones: {
      'Tipo': 'Supercardioide (condensador)',
      'Respuesta de Frecuencia': '20Hz - 20kHz',
      'Sensibilidad': '-30.5 dBV/Pa (30.5 mV @ 94 dB SPL)',
      'Impedancia': '200Ω',
      'Peso': '165g',
      'Longitud': '280mm',
      'Alimentación': 'Batería AA o Phantom 48V',
      'Patrón Polar': 'Supercardioide',
    },
  },
  {
    id: '5',
    nombre: 'Micrófono Shure SM7B',
    descripcion: 'Micrófono dinámico cardioide profesional para estudio. Estándar de la industria para podcasting, locución y grabación de voz.',
    categoria: 'Audio',
    departamento: 'Audio',
    sustitutos: ['4', '6'],
    fabricante: 'Shure',
    modelo: 'SM7B',
    imagen: 'https://www.shure.com/damfiles/default/shure_americas/products/microphones/sm7b/sm7b-product-image.png',
    manualUrl: 'https://www.shure.com/en-US/support/downloads/sm7b',
    recomendaciones: [
      'Requiere preamplificador con al menos 60dB de ganancia',
      'Posicionar a 15-30cm del sujeto para mejor captura',
      'Usar con pop filter para reducir plosivas',
      'Ajustar switches de respuesta según aplicación',
      'Ideal para voz, instrumentos y podcasting',
      'Mantener limpio el protector de viento',
    ],
    unidadesFisicas: [
      {
        id: 'u10',
        numeroSerie: 'SN-SM7B-001',
        fechaCompra: '2024-02-10',
        proveedor: 'Shure Argentina',
        estado: 'disponible',
        equipoTipoId: '5',
      },
      {
        id: 'u11',
        numeroSerie: 'SN-SM7B-002',
        fechaCompra: '2024-04-20',
        proveedor: 'Shure Argentina',
        estado: 'reservado-blando',
        equipoTipoId: '5',
      },
    ],
    especificaciones: {
      'Tipo': 'Dinámico Cardioide',
      'Respuesta de Frecuencia': '50Hz - 20kHz',
      'Sensibilidad': '-59.0 dBV/Pa (1.12 mV @ 94 dB SPL)',
      'Impedancia': '150Ω',
      'Peso': '748g',
      'Dimensiones': '157 x 49 x 44mm',
      'Alimentación': 'No requiere (pasivo)',
      'Patrón Polar': 'Cardioide',
      'Switches': 'Respuesta de graves, respuesta de agudos',
    },
  },
  {
    id: '6',
    nombre: 'Micrófono Sennheiser MKH 416',
    descripcion: 'Micrófono de cañón profesional para exteriores',
    categoria: 'Audio',
    departamento: 'Audio',
    sustitutos: ['4', '5'],
    imagen: 'https://en-us.sennheiser.com/dam/jcr:3a0a3a0a-3a0a-3a0a-3a0a-3a0a3a0a3a0a/mkh-416-p48u-product-image.png',
    unidadesFisicas: [
      {
        id: 'u12',
        numeroSerie: 'SN-MKH416-001',
        fechaCompra: '2024-03-05',
        proveedor: 'Sennheiser',
        estado: 'disponible',
        equipoTipoId: '6',
      },
    ],
    especificaciones: {
      'Tipo': 'Supercardioide',
      'Frecuencia': '40Hz - 20kHz',
      'Peso': '185g',
    },
  },
  {
    id: '7',
    nombre: 'Trípode Manfrotto 055',
    descripcion: 'Trípode profesional de aluminio con sistema de bloqueo rápido. Ideal para cámaras de video y fotografía profesional. Robusto y estable.',
    categoria: 'Soporte',
    departamento: 'Video',
    sustitutos: ['8'],
    fabricante: 'Manfrotto',
    modelo: '055XPRO3',
    imagen: 'https://www.manfrotto.com/on/demandware.static/-/Sites-manfrotto-master-catalog/default/dw8a8a8a8a/images/large/055XPRO3_3_Section_Aluminum_Tripod_Black_055XPRO3-BH_01.jpg',
    manualUrl: 'https://www.manfrotto.com/global/support/',
    recomendaciones: [
      'Verificar que todas las patas estén bloqueadas antes de usar',
      'Usar nivel de burbuja para asegurar estabilidad',
      'Extender primero las secciones superiores para mejor estabilidad',
      'Limpiar después de uso en exteriores',
      'Verificar tornillos y conexiones periódicamente',
      'Usar con cabeza fluida para video suave',
    ],
    unidadesFisicas: [
      {
        id: 'u13',
        numeroSerie: 'SN-MAN055-001',
        fechaCompra: '2024-01-25',
        proveedor: 'Manfrotto Argentina',
        estado: 'disponible',
        equipoTipoId: '7',
      },
      {
        id: 'u14',
        numeroSerie: 'SN-MAN055-002',
        fechaCompra: '2024-03-12',
        proveedor: 'Manfrotto Argentina',
        estado: 'en-prestamo',
        equipoTipoId: '7',
      },
      {
        id: 'u15',
        numeroSerie: 'SN-MAN055-003',
        fechaCompra: '2024-05-08',
        proveedor: 'Manfrotto Argentina',
        estado: 'disponible',
        equipoTipoId: '7',
      },
      {
        id: 'u16',
        numeroSerie: 'SN-MAN055-004',
        fechaCompra: '2024-06-20',
        proveedor: 'Manfrotto Argentina',
        estado: 'reservado-duro',
        equipoTipoId: '7',
      },
    ],
    especificaciones: {
      'Altura máxima': '165cm (sin columna central)',
      'Altura mínima': '11cm',
      'Altura con columna': '183cm',
      'Peso': '2.8kg',
      'Carga máxima': '8kg',
      'Material': 'Aluminio',
      'Secciones': '3 por pata',
      'Plato': '100mm con sistema rápido',
    },
  },
  {
    id: '8',
    nombre: 'Trípode Gitzo GT3543XLS',
    descripcion: 'Trípode de fibra de carbono profesional',
    categoria: 'Soporte',
    departamento: 'Video',
    sustitutos: ['7'],
    imagen: 'https://www.zhiyun-tech.com/wp-content/uploads/2020/01/crane-3s-product-image.jpg',
    unidadesFisicas: [
      {
        id: 'u17',
        numeroSerie: 'SN-GITZO-001',
        fechaCompra: '2024-02-18',
        proveedor: 'Gitzo',
        estado: 'disponible',
        equipoTipoId: '8',
      },
    ],
    especificaciones: {
      'Altura máxima': '180cm',
      'Altura mínima': '12cm',
      'Peso': '2.1kg',
    },
  },
  {
    id: '9',
    nombre: 'Grabadora Zoom H6',
    descripcion: 'Grabadora portátil de 6 canales con micrófonos intercambiables. Ideal para grabación de campo, entrevistas y producción de audio.',
    categoria: 'Audio',
    departamento: 'Audio',
    sustitutos: ['10'],
    fabricante: 'Zoom',
    modelo: 'H6',
    imagen: 'https://zoomcorp.com/wp-content/uploads/2020/01/h6-hero-image.jpg',
    manualUrl: 'https://zoomcorp.com/en/us/handheld-recorders/handheld-recorders/h6-handy-recorder/downloads/',
    recomendaciones: [
      'Usar tarjetas SD Clase 10 o superior para grabación sin interrupciones',
      'Verificar nivel de baterías antes de cada uso',
      'Usar micrófono XY para grabación estéreo',
      'Configurar niveles de entrada antes de grabar',
      'Usar con auriculares para monitoreo en tiempo real',
      'Formatear tarjeta SD en el dispositivo antes del primer uso',
    ],
    unidadesFisicas: [
      {
        id: 'u18',
        numeroSerie: 'SN-H6-001',
        fechaCompra: '2024-01-30',
        proveedor: 'Zoom',
        estado: 'disponible',
        equipoTipoId: '9',
      },
      {
        id: 'u19',
        numeroSerie: 'SN-H6-002',
        fechaCompra: '2024-04-05',
        proveedor: 'Zoom',
        estado: 'en-prestamo',
        equipoTipoId: '9',
      },
    ],
    especificaciones: {
      'Canales': '6 (4 XLR/TRS + 2 en micrófono intercambiable)',
      'Formato de Grabación': 'WAV (96kHz/24-bit), MP3',
      'Micrófonos Intercambiables': 'XY, MS, Shotgun',
      'Peso': '280g',
      'Dimensiones': '120 x 60 x 40mm',
      'Batería': '2x AA (hasta 20 horas)',
      'Almacenamiento': 'SD/SDHC/SDXC hasta 128GB',
      'Conectividad': 'USB 2.0, salida de auriculares',
      'Pantalla': 'LCD retroiluminado',
    },
  },
  {
    id: '10',
    nombre: 'Grabadora Sound Devices MixPre-6',
    descripcion: 'Grabadora profesional de campo de 6 canales',
    categoria: 'Audio',
    departamento: 'Audio',
    sustitutos: ['9'],
    imagen: 'https://www.sounddevices.com/wp-content/uploads/2020/01/mixpre-6-product-image.jpg',
    unidadesFisicas: [
      {
        id: 'u20',
        numeroSerie: 'SN-MIXPRE6-001',
        fechaCompra: '2024-03-22',
        proveedor: 'Sound Devices',
        estado: 'disponible',
        equipoTipoId: '10',
      },
    ],
    especificaciones: {
      'Canales': '6',
      'Formato': 'WAV/BWF',
      'Peso': '680g',
    },
  },
  {
    id: '11',
    nombre: 'Monitor Atomos Ninja V',
    descripcion: 'Monitor grabador 4K HDR de 5 pulgadas con grabación ProRes y DNxHR. Permite monitoreo profesional y grabación externa simultánea.',
    categoria: 'Monitores',
    departamento: 'Video',
    sustitutos: ['12'],
    fabricante: 'Atomos',
    modelo: 'Ninja V',
    imagen: 'https://www.atomos.com/wp-content/uploads/2018/04/ninja-v-hero-image.jpg',
    manualUrl: 'https://www.atomos.com/ninja-v/support',
    recomendaciones: [
      'Usar SSD compatible para grabación ProRes/DNxHR',
      'Verificar que el cable HDMI sea de alta velocidad',
      'Configurar formato de grabación según necesidades de post',
      'Usar batería externa para sesiones largas',
      'Calibrar monitor para colorimetría precisa',
      'Mantener firmware actualizado para nuevas funciones',
    ],
    unidadesFisicas: [
      {
        id: 'u21',
        numeroSerie: 'SN-NINJA5-001',
        fechaCompra: '2024-02-14',
        proveedor: 'Atomos',
        estado: 'disponible',
        equipoTipoId: '11',
      },
      {
        id: 'u22',
        numeroSerie: 'SN-NINJA5-002',
        fechaCompra: '2024-05-10',
        proveedor: 'Atomos',
        estado: 'reservado-blando',
        equipoTipoId: '11',
      },
    ],
    especificaciones: {
      'Tamaño de Pantalla': '5 pulgadas táctil',
      'Resolución de Pantalla': '1920x1080 (Full HD)',
      'Grabación': 'ProRes, DNxHR, H.265 hasta 4K 60p',
      'Entrada': 'HDMI 2.0',
      'Peso': '300g',
      'Dimensiones': '145 x 90 x 50mm',
      'Alimentación': 'Batería interna o externa',
      'Almacenamiento': 'SSD 2.5" SATA',
      'HDR': 'HDR10, HLG',
    },
  },
  {
    id: '12',
    nombre: 'Monitor SmallHD Focus 5',
    descripcion: 'Monitor profesional de 5 pulgadas con touchscreen',
    categoria: 'Monitores',
    departamento: 'Video',
    sustitutos: ['11'],
    imagen: 'https://www.smallhd.com/wp-content/uploads/2020/01/focus-5-product-image.jpg',
    unidadesFisicas: [
      {
        id: 'u23',
        numeroSerie: 'SN-FOCUS5-001',
        fechaCompra: '2024-04-08',
        proveedor: 'SmallHD',
        estado: 'disponible',
        equipoTipoId: '12',
      },
    ],
    especificaciones: {
      'Tamaño': '5 pulgadas',
      'Resolución': '1920x1080',
      'Peso': '350g',
    },
  },
  {
    id: '13',
    nombre: 'Luz LED Godox SL-60W',
    descripcion: 'Panel LED de 60W con control de temperatura de color continuo. Ideal para iluminación de estudio y sets pequeños. Sin parpadeo y bajo consumo.',
    categoria: 'Iluminación',
    departamento: 'Video',
    sustitutos: ['14'],
    fabricante: 'Godox',
    modelo: 'SL-60W',
    imagen: 'https://www.godox.com/wp-content/uploads/2020/01/sl-60w-product-image.jpg',
    manualUrl: 'https://www.godox.com/support/',
    recomendaciones: [
      'Usar con softbox o difusor para iluminación suave',
      'Ajustar temperatura de color según tipo de iluminación ambiente',
      'Verificar que el ventilador funcione correctamente',
      'No cubrir las rejillas de ventilación durante uso',
      'Usar con soporte de luz robusto para estabilidad',
      'Calibrar temperatura de color con medidor si es necesario',
    ],
    unidadesFisicas: [
      {
        id: 'u24',
        numeroSerie: 'SN-SL60W-001',
        fechaCompra: '2024-01-18',
        proveedor: 'Godox',
        estado: 'disponible',
        equipoTipoId: '13',
      },
      {
        id: 'u25',
        numeroSerie: 'SN-SL60W-002',
        fechaCompra: '2024-03-25',
        proveedor: 'Godox',
        estado: 'en-prestamo',
        equipoTipoId: '13',
      },
      {
        id: 'u26',
        numeroSerie: 'SN-SL60W-003',
        fechaCompra: '2024-06-15',
        proveedor: 'Godox',
        estado: 'disponible',
        equipoTipoId: '13',
      },
    ],
    especificaciones: {
      'Potencia': '60W',
      'Temperatura de Color': '3200K-5600K (ajustable)',
      'CRI': '≥95',
      'Flujo Luminoso': 'Equivalente a 500W tungsteno',
      'Peso': '1.2kg',
      'Dimensiones': '200 x 200 x 100mm',
      'Alimentación': 'AC 100-240V',
      'Control': 'Dimmer y temperatura de color',
      'Ventilador': 'Integrado con control automático',
    },
  },
  {
    id: '14',
    nombre: 'Luz LED Aputure 300D',
    descripcion: 'Panel LED de 300W con control remoto',
    categoria: 'Iluminación',
    departamento: 'Video',
    sustitutos: ['13'],
    imagen: 'https://www.aputure.com/wp-content/uploads/2020/01/300d-product-image.jpg',
    unidadesFisicas: [
      {
        id: 'u27',
        numeroSerie: 'SN-300D-001',
        fechaCompra: '2024-02-28',
        proveedor: 'Aputure',
        estado: 'disponible',
        equipoTipoId: '14',
      },
    ],
    especificaciones: {
      'Potencia': '300W',
      'Temperatura': '2700K-6500K',
      'Peso': '3.2kg',
    },
  },
  {
    id: '15',
    nombre: 'Estabilizador DJI Ronin-S',
    descripcion: 'Gimbal de 3 ejes motorizado para cámaras DSLR y mirrorless. Proporciona estabilización suave y control preciso para tomas en movimiento.',
    categoria: 'Soporte',
    departamento: 'Video',
    sustitutos: ['16'],
    fabricante: 'DJI',
    modelo: 'Ronin-S',
    imagen: 'https://www.dji.com/image/dji-ronin-s-hero.jpg',
    manualUrl: 'https://www.dji.com/ronin-s/support',
    recomendaciones: [
      'Balancear correctamente la cámara antes de encender',
      'Calibrar gimbal después de cambiar configuración de cámara',
      'Usar modo Sport para movimientos rápidos',
      'Verificar nivel de batería antes de sesiones largas',
      'Mantener firmware actualizado para mejor rendimiento',
      'Usar con soporte de seguimiento para mejores resultados',
    ],
    unidadesFisicas: [
      {
        id: 'u28',
        numeroSerie: 'SN-RONINS-001',
        fechaCompra: '2024-03-15',
        proveedor: 'DJI',
        estado: 'disponible',
        equipoTipoId: '15',
      },
      {
        id: 'u29',
        numeroSerie: 'SN-RONINS-002',
        fechaCompra: '2024-05-20',
        proveedor: 'DJI',
        estado: 'en-prestamo',
        equipoTipoId: '15',
      },
    ],
    especificaciones: {
      'Carga Máxima': '3.6kg',
      'Batería': 'Hasta 12 horas de uso continuo',
      'Peso': '1.3kg',
      'Dimensiones': '365 x 100 x 100mm',
      'Rango de Movimiento': '360° pan, 360° tilt, 360° roll',
      'Control': 'App móvil, joystick, botones físicos',
      'Conectividad': 'USB-C, Bluetooth',
      'Modos': 'Follow, FPV, Sport, Custom',
    },
  },
  {
    id: '16',
    nombre: 'Estabilizador Zhiyun Crane 3S',
    descripcion: 'Gimbal profesional de 3 ejes con seguimiento',
    categoria: 'Soporte',
    departamento: 'Video',
    sustitutos: ['15'],
    imagen: 'https://www.zhiyun-tech.com/wp-content/uploads/2020/01/crane-3s-product-image.jpg',
    unidadesFisicas: [
      {
        id: 'u30',
        numeroSerie: 'SN-CRANE3S-001',
        fechaCompra: '2024-04-12',
        proveedor: 'Zhiyun',
        estado: 'disponible',
        equipoTipoId: '16',
      },
    ],
    especificaciones: {
      'Carga máxima': '4.5kg',
      'Batería': '14 horas',
      'Peso': '1.5kg',
    },
  },
];

export function ArticulosPrestamoView({ onNavigate }: Props) {
  const { t } = useI18n();
  const [equipos, setEquipos] = useState<EquipoTipo[]>(EQUIPOS_MOCK);
  const [equipoSeleccionado, setEquipoSeleccionado] = useState<EquipoTipo | null>(null);
  const [busqueda, setBusqueda] = useState('');

  const equiposFiltrados = equipos.filter(eq => 
    busqueda === '' ||
    eq.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    eq.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  const getDisponibilidad = (equipo: EquipoTipo) => {
    const disponible = equipo.unidadesFisicas.filter(u => u.estado === 'disponible').length;
    const total = equipo.unidadesFisicas.length;
    return { disponible, total };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#F7F7FC' }}>
      <OrangeHeader
        title={t.equipos.title}
        subtitle={t.equipos.subtitulo}
        icon={Package}
        actions={[
          {
            label: t.equipos.nuevoEquipo,
            onClick: () => {/* TODO: Modal nuevo equipo */},
            primary: true,
          },
        ]}
      />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        {/* ── Barra de búsqueda ── */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ position: 'relative', maxWidth: '500px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#6B7280' }} />
            <input
              type="text"
              placeholder={t.equipos.buscarEquipos}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px 10px 40px',
                border: '1px solid #E0E0EE',
                borderRadius: '8px',
                fontSize: '14px',
                backgroundColor: 'white',
              }}
            />
          </div>
        </div>

        {/* ── Grid de Equipos (6 columnas) ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '20px',
        }}>
          {equiposFiltrados.map(equipo => {
            const { disponible, total } = getDisponibilidad(equipo);
            const isSelected = equipoSeleccionado?.id === equipo.id;

            return (
              <div
                key={equipo.id}
                onClick={() => setEquipoSeleccionado(equipo)}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '16px',
                  cursor: 'pointer',
                  border: isSelected ? '2px solid #8B0000' : '1px solid #E0E0EE',
                  boxShadow: isSelected ? '0 4px 12px rgba(139, 0, 0, 0.15)' : '0 1px 3px rgba(0,0,0,0.1)',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }
                }}
              >
                {/* Imagen del equipo */}
                {equipo.imagen && (
                  <div style={{
                    width: '100%',
                    height: '160px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    marginBottom: '12px',
                    backgroundColor: '#F7F7FC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <img
                      src={equipo.imagen}
                      alt={equipo.nombre}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                
                {/* Nombre */}
                <h3 style={{ 
                  margin: '0 0 6px 0', 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  color: '#111118',
                  lineHeight: 1.3,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}>
                  {equipo.nombre}
                </h3>
                
                {/* Categoría y Departamento */}
                <p style={{ 
                  margin: '0 0 8px 0', 
                  fontSize: '11px', 
                  color: '#6B7280',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {equipo.categoria} • {equipo.departamento}
                </p>
                
                {/* Disponibilidad */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  marginTop: 'auto',
                  flexWrap: 'wrap',
                  gap: '4px',
                }}>
                  <div style={{
                    padding: '4px 8px',
                    backgroundColor: disponible > 0 ? '#00B87A15' : '#E53E3E15',
                    color: disponible > 0 ? '#00B87A' : '#E53E3E',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: 600,
                  }}>
                    {disponible}/{total}
                  </div>
                  {equipo.sustitutos.length > 0 && (
                    <div style={{ 
                      fontSize: '10px', 
                      color: '#6B7280',
                      padding: '4px 6px',
                      backgroundColor: '#F7F7FC',
                      borderRadius: '4px',
                    }}>
                      {equipo.sustitutos.length} sub
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Modal de Detalle del Equipo ── */}
      {equipoSeleccionado && (
          <div
            style={{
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
              padding: '24px',
            }}
            onClick={() => setEquipoSeleccionado(null)}
          >
            <div
              style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                maxWidth: '900px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '24px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700, color: '#111118' }}>
                  {t.equipos.detalleEquipo}
                </h2>
                <button
                  onClick={() => setEquipoSeleccionado(null)}
                  style={{
                    padding: '8px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6B7280',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#F3F4F6';
                    e.currentTarget.style.color = '#111118';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#6B7280';
                  }}
                >
                  <XCircle size={20} />
                </button>
              </div>
              {/* Imagen grande del equipo seleccionado */}
              {equipoSeleccionado.imagen && (
                <div style={{
                  width: '100%',
                  height: '300px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  marginBottom: '24px',
                  backgroundColor: '#F7F7FC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}>
                  <img
                    src={equipoSeleccionado.imagen}
                    alt={equipoSeleccionado.nombre}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 700, color: '#111118' }}>
                  {equipoSeleccionado.nombre}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: '#6B7280' }}>
                  {equipoSeleccionado.descripcion}
                </p>
              </div>

              {/* ── Información del Fabricante ── */}
              {(equipoSeleccionado.fabricante || equipoSeleccionado.modelo) && (
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {equipoSeleccionado.fabricante && (
                      <div>
                        <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>{t.equipos.fabricante}</div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#111118' }}>{equipoSeleccionado.fabricante}</div>
                      </div>
                    )}
                    {equipoSeleccionado.modelo && (
                      <div>
                        <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>{t.equipos.modelo}</div>
                        <div style={{ fontSize: '14px', fontWeight: 500, color: '#111118' }}>{equipoSeleccionado.modelo}</div>
                      </div>
                    )}
                    {equipoSeleccionado.manualUrl && (
                      <div style={{ marginLeft: 'auto' }}>
                        <a
                          href={equipoSeleccionado.manualUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 16px',
                            backgroundColor: '#8B0000',
                            color: 'white',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            fontSize: '13px',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#6B0000';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#8B0000';
                          }}
                        >
                          <ExternalLink size={14} />
                          {t.equipos.verManual}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── Especificaciones ── */}
              {equipoSeleccionado.especificaciones && (
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                    {t.equipos.especificaciones}
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                    {Object.entries(equipoSeleccionado.especificaciones).map(([key, value]) => (
                      <div key={key}>
                        <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>{key}</div>
                        <div style={{ fontSize: '14px', fontWeight: 500, color: '#111118' }}>{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Recomendaciones de Uso ── */}
              {equipoSeleccionado.recomendaciones && equipoSeleccionado.recomendaciones.length > 0 && (
                <div style={{
                  backgroundColor: '#FFF4F0',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '20px',
                  border: '1px solid #8B000040',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: 600, color: '#111118', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertCircle size={18} color="#8B0000" />
                    {t.equipos.recomendaciones}
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {equipoSeleccionado.recomendaciones.map((recomendacion, idx) => (
                      <li key={idx} style={{ fontSize: '14px', color: '#3A3A52', lineHeight: 1.6 }}>
                        {recomendacion}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* ── Unidades Físicas ── */}
              <div style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '16px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#111118' }}>
                    {t.equipos.unidadesFisicas} ({equipoSeleccionado.unidadesFisicas.length})
                  </h3>
                  <button
                    onClick={() => {/* TODO: Agregar unidad */}}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#8B0000',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                  >
                    <Plus size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {t.equipos.agregarUnidad}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {equipoSeleccionado.unidadesFisicas.map(unidad => {
                    const estadoConfig = ESTADO_CONFIG[unidad.estado];
                    const EstadoIcon = estadoConfig.icon;

                    return (
                      <div
                        key={unidad.id}
                        style={{
                          padding: '16px',
                          backgroundColor: '#F7F7FC',
                          borderRadius: '8px',
                          border: '1px solid #E0E0EE',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#111118' }}>
                                {unidad.numeroSerie}
                              </h4>
                              <button
                                onClick={() => {/* TODO: Generar QR */}}
                                style={{
                                  padding: '4px',
                                  border: 'none',
                                  background: 'transparent',
                                  cursor: 'pointer',
                                }}
                              >
                                <QrCode size={16} style={{ color: '#3A3A52' }} />
                              </button>
                            </div>
                            <div style={{ fontSize: '12px', color: '#6B7280' }}>
                              {t.equipos.comprado}: {unidad.fechaCompra} • {unidad.proveedor}
                            </div>
                          </div>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 12px',
                            backgroundColor: `${estadoConfig.color}15`,
                            color: estadoConfig.color,
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: 600,
                          }}>
                            <EstadoIcon size={14} />
                            {estadoConfig.label}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
