# Memòria Tècnica: Refactorización y Optimización de la Arquitectura (Campus AHC)

> [!NOTE]
> **Propósito del Documento:** Este informe detalla el proceso de reestructuración profunda (Refactoring) llevado a cabo en la capa lógica del Prototipo Interactivo AHC. Está diseñado para integrarse en la **Memòria Tècnica** y ser evaluado por el supervisor técnico (Alejandro).

## 1. Resolución del Antipatrón "God Object" y Contaminación del Alcance Global

**Problema Original:**
El archivo `script.js` actuaba como un "God Object", un archivo masivo de más de 650 líneas que acumulaba la lógica de estado (datos), la manipulación de la interfaz gráfica (UI), la gestión de eventos de usuario y la lógica individual de cada juego interactivo. Esto provocaba una grave contaminación del alcance global (`Global Scope Pollution`), colisiones de nombres de variables y dificultad extrema para el mantenimiento.

**Solución Implementada:**
Se implementó un patrón de **Modular Architecture** basado en `ES6 Modules`, separando responsabilidades (Separation of Concerns) en archivos altamente especializados:
1. **`state.js`:** Actúa como la única fuente de verdad (Single Source of Truth). Gestiona el estado global (como el idioma actual, datos de las fichas, y referencias de seguridad para Timers) bajo un único espacio de nombres protegido (`window.AHCState`).
2. **`main.js` (Entry Point):** Funciona como el orquestador principal. Importa y ejecuta las dependencias en el orden correcto, garantizando que no existan errores de carga silenciosos y eliminando la secuencia frágil de scripts en el `index.html`.

## 2. Separación de Lógica (UI y Events)

**Problema Original:**
Las etiquetas HTML estaban acopladas directamente a funciones de Javascript mediante eventos en línea (ej. `onclick="setLanguage('es')"`). Esto mezclaba la capa de marcado (HTML) con la de comportamiento (Javascript), contraviniendo los principios modernos de desarrollo web (Unobtrusive Javascript).

**Solución Implementada:**
1. **`ui.js`:** Se abstrajo toda la lógica de dibujo, actualización del DOM y traducciones (i18n).
2. **`events.js`:** Se encargó de interceptar las acciones del usuario. Se reemplazaron todos los `onclick` en línea por **Event Listeners** añadidos programáticamente (`addEventListener`). Esto permitió una vinculación segura que depende del ciclo de vida del DOM (`DOMContentLoaded`) sin bloquear la carga inicial.
3. **`script.js`:** Quedó liberado de la manipulación superficial del DOM y se enfocó estrictamente en la lógica pesada de las mecánicas interactivas de las actividades H5P.

## 3. Prevención de Fugas de Memoria (Memory Leaks) y Recolección de Basura (Garbage Collection)

**Problema Original:**
Las simulaciones de video interactivo y minijuegos utilizaban `setInterval` y `setTimeout` para actualizar barras de progreso y manejar secuencias. Al cerrar un modal (actividad) sin completar, estos temporizadores continuaban ejecutándose en segundo plano para siempre (Zombie Timers), consumiendo CPU de forma progresiva hasta bloquear el navegador del usuario.

**Solución Implementada:**
- Se integró un **Registro Central de Temporizadores** dentro del `AHCState` (ej. `AHCState.videoPlaybackTimer`).
- Se interceptó el evento de cierre de modales (`closeModal()`) inyectando llamadas preventivas a `clearInterval()` y `clearTimeout()`.
- **Estrategia de Recolección de Basura (Garbage Collector Sweep):** Al destruir las actividades cerradas, se aplicó `modalOaBody.innerHTML = ''` como primera medida, destruyendo las referencias a los nodos DOM. Esto permite que el motor V8 (o equivalente) recolecte e inutilice los Event Listeners "huérfanos" (Orphan Listeners) de manera automática.

## 4. Optimización Extrema del DOM (Erradicación del Abuso de innerHTML)

**Problema Original:**
Las funciones encargadas de generar tablas dinámicas (Backlog) e interfaces de actividades complejas utilizaban de forma reiterada la concatenación y asignación directa a la propiedad `innerHTML` (`element.innerHTML += ...`). Este antipatrón obliga al navegador a:
1. Destruir todo el árbol de nodos existente.
2. Analizar el nuevo String HTML.
3. Repintar (Re-render) y re-evaluar la interfaz completa en cada iteración de un bucle.

**Solución Implementada:**
- **Construcción en Memoria (DocumentFragment):** Se construyó una función de utilidad nativa `el(tag, props, ...children)` que actúa como un motor de renderizado virtual ultraligero.
- **Rendimiento Mejorado:** La generación del DOM (ej. en `OA-01`, `OA-02`, y `OA-03`) ahora se construye utilizando `document.createElement` directamente en la memoria caché a través de un `DocumentFragment`.
- **Inyección por Lotes:** Todos los nodos interactivos se inyectan en el DOM en una única y rápida operación (`appendChild`), reduciendo drásticamente los Reflows del navegador, previniendo vulnerabilidades de inyección de código (XSS) e impulsando la fluidez (FPS) de las microinteracciones al máximo.

---
> [!TIP]
> **Conclusión General:** El paso de un modelo de "Script Global Monolítico" a un ecosistema de **Módulos ES6 Orientados a Eventos y Estado** ha garantizado la estabilidad del prototipo. El sistema ahora es altamente escalable, permitiendo la integración futura de decenas de nuevas actividades OAs sin sacrificar rendimiento ni incurrir en sobrecarga técnica.
