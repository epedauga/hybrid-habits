# HYBRID HABITS

**Una rutina no es solo entrenar.**

HYBRID HABITS es una aplicación web de uso personal que reúne entrenamiento, alimentación, descanso y un temporizador de intervalos en una sola experiencia móvil. Es un proyecto de **diseño UX/UI y desarrollo frontend**: una forma de explorar cómo convertir una rutina cotidiana en una interfaz clara, rápida de consultar y fácil de mantener.

> **La idea:** menos tiempo organizando herramientas; más claridad sobre lo que toca hacer.

## El desafío

Una rutina combina tareas distintas: seguir un plan de entrenamiento, consultar pautas de alimentación, registrar el descanso y controlar los tiempos de una sesión. Gestionarlas por separado fragmenta la experiencia.

El desafío de diseño fue reunir esas necesidades **sin convertir la aplicación en un panel sobrecargado**. La solución propone cuatro módulos con navegación inferior, una jerarquía visual consistente y acciones directas.

## La solución

| Módulo | Qué resuelve |
| --- | --- |
| **Workout** | Consultar rutinas semanales, cambiar entre opciones de planificación y marcar ejercicios. |
| **Nutrition** | Consultar y alternar entre dos planes de alimentación predefinidos. |
| **Sleep** | Registrar el descanso y revisar la información guardada localmente. |
| **Timer** | Configurar intervalos de actividad y descanso con cuenta regresiva y señales de audio durante el uso activo. |

Los cuatro módulos comparten una misma interfaz, pero cada uno tiene una función concreta. La aplicación no busca sustituir herramientas especializadas ni ofrecer asesoramiento personalizado.

## Decisiones de UX/UI

- **Mobile-only:** interfaz con ancho máximo de **480 px**, incluso en escritorio. La prioridad es el uso desde el teléfono.
- **Navegación persistente:** acceso a los cuatro módulos desde la barra inferior.
- **Jerarquía visual:** tarjetas, etiquetas y estados para facilitar la lectura rápida.
- **Identidad consistente:** tema oscuro, tipografía Sora e iconografía SVG.
- **Interacciones directas:** consultar, seleccionar y registrar sin recorridos innecesarios.

El diseño sigue evolucionando: la consistencia de componentes, los estados de interacción y la accesibilidad forman parte del trabajo pendiente.

## Implementación técnica

**Stack:** HTML5, CSS3 y JavaScript sin frameworks ni proceso de compilación.

La aplicación utiliza:

- **`localStorage` y `sessionStorage`** para conservar registros, preferencias y determinados estados de uso.
- **`BroadcastChannel`** para comunicar cambios entre pestañas compatibles del mismo origen.
- **Web Audio API y Speech Synthesis API** para las señales del temporizador.
- **SVG** para los íconos de la interfaz.

La separación de archivos busca que los datos, la lógica y la presentación puedan modificarse sin intervenir en un único archivo monolítico.

### Estructura del proyecto

```text
hybrid-habits/
├── index.html
├── css/
│   ├── tokens.css
│   ├── styles.css
│   └── components/
│       └── quick-cards.css
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── audio.js
│   │   └── workout.js
│   ├── data/
│   │   └── plans.js
│   └── modules/
│       ├── timer.js
│       └── views.js
├── .gitignore
└── README.md
```

- **`app.js`** coordina la inicialización y el comportamiento general.
- **`core/`** contiene lógica reutilizable de entrenamiento y audio.
- **`data/`** reúne los planes predefinidos.
- **`modules/`** agrupa el temporizador y el renderizado de las vistas.
- **`css/`** separa las variables visuales, los estilos generales y los componentes específicos.

Los scripts se cargan mediante `defer` en un orden definido desde `index.html`. **No se utilizan módulos ES** ni dependencias de Node.js.

## Ejecutar el proyecto

1. Descargá el repositorio y abrí la carpeta en VS Code.
2. Iniciá un servidor local desde la carpeta del proyecto. Si tenés Python instalado, podés ejecutar:

   ```bash
   python -m http.server 8000
   ```

3. Abrí `http://localhost:8000` en el navegador.

También podés usar una extensión de servidor local de VS Code. No hay instalación de paquetes ni etapa de build.

## Alcance y limitaciones

Esta versión es un **prototipo funcional en evolución**. Los datos se guardan en el navegador: no hay cuentas, backend ni sincronización entre dispositivos. Borrar los datos del sitio puede eliminar el historial.

El temporizador depende de las restricciones del navegador móvil. **No se garantiza la reproducción de alertas con el teléfono bloqueado o la página en segundo plano.** Tampoco hay una suite de pruebas automatizadas documentada.

Los planes incluidos son contenido predefinido de la aplicación y no representan recomendaciones individuales de entrenamiento o alimentación.

## Próximas iteraciones

1. Mejorar la precisión del temporizador y la recuperación de sesiones al volver a la aplicación.
2. Revisar el registro de entrenamientos por fecha y el historial de actividad.
3. Unificar componentes, estados y criterios de accesibilidad.
4. Evaluar una versión instalable como PWA.

Estas mejoras son **objetivos futuros**, no funcionalidades implementadas.

## Qué demuestra este proyecto

HYBRID HABITS es un ejercicio de **pensamiento de producto llevado a código**: delimitar un problema, diseñar una experiencia enfocada, implementar interacciones reales y reconocer qué decisiones deben revisarse en la siguiente iteración.

**Diseño de producto · UX/UI · Frontend**

---

*Proyecto personal en desarrollo. No se incluye una licencia de reutilización declarada.*
