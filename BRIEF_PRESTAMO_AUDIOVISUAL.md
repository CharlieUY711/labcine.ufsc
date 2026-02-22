# Sistema de Préstamo de Equipamiento Audiovisual
## Brief Ejecutivo v1.0 | 2025

Este documento resume el brief completo para el desarrollo del sistema de préstamo audiovisual basado en Marketplace Builder.

## Módulos Nuevos Requeridos

### 1. Proyectos (Lista Ponderada)
- Lista de proyectos institucionales predefinidos
- Cardinal de prioridad (número más bajo = mayor prioridad)
- Configurable por Coordinador
- Plazo máximo de devolución por proyecto

### 2. Pedidos (Flujo Completo)
- Un pedido = N kits
- Estados: Borrador → Enviado → En evaluación → Aprobado → En préstamo → Devuelto → Cerrado
- Plazo de aprobación: 36 horas (recordatorio cada 4hs)
- Flujo de 5 pasos: Proyecto → Kits → Fechas → Disponibilidad → Confirmación

### 3. Kits
- Kits predefinidos (plantillas configurables)
- Armado libre por el usuario (drag & drop)
- Búsqueda de artículos del catálogo

### 4. Producción (Motor de Disponibilidad)
- Evalúa disponibilidad real por unidad física
- Consulta sustitutos definidos en artículo-tipo
- Calcula fechas alternativas
- Genera respuesta con configuración disponible o alternativa
- Reservas blandas (condicionadas) y duras (confirmadas)

### 5. Calendario Global
- Vista por unidad física (número de serie)
- Turnos editables: Entrega 8-13, Recepción 14-18
- Reservas blandas y duras diferenciadas visualmente

### 6. Notificaciones
- Mail + WhatsApp (adaptadores intercambiables)
- Disparadores: ingreso de pedido, recordatorios, vencimientos, aprobaciones
- Configuración de canal por usuario

### 7. Foja de Usuario
- Historial de comportamiento
- Solo visible para Coordinador
- Registro de préstamos, devoluciones, atrasos

### 8. Sistema de Puntos
- Informativo (no bloquea pedidos)
- Puntos iniciales configurables
- Penalidad por día de atraso (configurable)
- Coordinador suma/quita puntos arbitrariamente

## Módulos a Adaptar

### Artículos
- Agregar estructura de dos capas: Artículo-tipo + Unidad física
- Unidad física: número de serie (obligatorio), fecha compra, proveedor, estado
- Estados: Disponible, Reservado (blando/duro), En préstamo, En mantenimiento, Baja
- Sustitutos posibles en artículo-tipo

### Compras
- Adaptar para reposición de unidades
- Baja de unidades físicas
- Ingreso de nuevas unidades al inventario

### Auth & Roles
- 5 niveles: Coordinador, Asistente, Pasante, Usuario solicitante, Auditor
- Etiquetas y permisos configurables por cliente

## Roles y Permisos

| Rol | Acceso Principal |
|-----|------------------|
| Coordinador | Acceso total. Aprueba/rechaza pedidos. Gestiona usuarios, puntos, configuración |
| Asistente | Registra entregas y devoluciones. Vista operativa del día |
| Pasante | Vista básica de pedidos. Registro de devoluciones con validación |
| Usuario Solicitante | Crea pedidos. Ve sus pedidos activos. No ve foja ni puntos |
| Auditor | Solo lectura. Acceso a reportes y auditoría |

## Design System

- Paleta: Naranja #FF6835, Celeste #00E6FF, Dark #111118
- Estados: Verde #00B87A (positivo), Rojo #E53E3E (crítico), Amarillo #F59E0B (intermedio)
- Tipografía: Syne (display) + Inter (cuerpo)
- Mobile-first: todos los componentes con variantes mobile

## Flujos Críticos

1. **Ingreso y confirmación de pedido** (Usuario)
2. **Aprobación de préstamo** (Coordinador) - 36hs plazo
3. **Entrega y devolución** (Asistente) - Turnos 8-13 / 14-18
4. **Baja y reposición** (Coordinador)

## Próximos Pasos de Implementación

1. ✅ Estructura de módulos en manifest
2. ⏳ Crear vistas base de módulos nuevos
3. ⏳ Adaptar módulo de Artículos para unidades físicas
4. ⏳ Implementar motor de disponibilidad
5. ⏳ Sistema de notificaciones
6. ⏳ Configuración de roles específicos
