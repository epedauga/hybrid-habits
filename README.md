# HYBRID HABITS

**Entrenamiento, alimentación, descanso y tiempo. Una rutina, un solo lugar.**

HYBRID HABITS es una aplicación web personal, diseñada para pantallas móviles, que reúne cuatro herramientas para organizar y registrar hábitos relacionados con la actividad física. Es un proyecto de **diseño de producto y desarrollo frontend**, construido con HTML, CSS y JavaScript sin frameworks.

**[Ver la aplicación](https://epedauga.github.io/hybrid-habits/)** · **[Explorar el código](https://github.com/epedauga/hybrid-habits)**

> La demo utiliza la dirección habitual de GitHub Pages. El enlace funcionará cuando Pages esté habilitado y publicado para este repositorio.

## El problema

Una rutina no se reduce a completar un entrenamiento. También incluye planificar, organizar la alimentación, registrar el descanso y administrar el tiempo de cada sesión. Cuando estas tareas están dispersas, resulta más difícil mantener una visión clara de lo que se hizo y lo que falta.

## La idea

**Reunir lo cotidiano en una interfaz pequeña y directa.** HYBRID HABITS busca reducir los pasos entre consultar una actividad y registrarla. En lugar de ofrecer un panel complejo, prioriza cuatro secciones accesibles desde una navegación inferior.

## Qué permite hacer

| Módulo | Funcionalidad actual |
| --- | --- |
| **Workout** | Consultar rutinas semanales, alternar entre modalidades de planificación y registrar ejercicios. |
| **Nutrition** | Consultar dos planes de alimentación incluidos en la aplicación y alternar entre ellos. |
| **Sleep** | Registrar información de descanso y consultar el historial almacenado localmente. |
| **Timer** | Configurar intervalos de trabajo y descanso, utilizar una cuenta regresiva y recibir señales de audio durante el uso activo. |

## Decisiones de diseño

- **Interfaz exclusivamente móvil:** el contenido mantiene un ancho máximo de **480 px**, también al abrirse en escritorio.
- **Navegación inferior:** acceso directo a los cuatro módulos principales.
- **Jerarquía visual:** tarjetas, indicadores de estado y colores por módulo para facilitar la lectura.
- **Enfoque funcional:** la interfaz prioriza las acciones de consulta y registro frente a elementos decorativos.

<!-- Captura pendiente: agregá una imagen real del proyecto cuando esté lista.
     Ejemplo: ![Pantalla principal de HYBRID HABITS](assets/preview.png) -->

## Stack tecnológico

| Tecnología | Uso en el proyecto |
| --- | --- |
| **HTML5** | Estructura y controles de la interfaz. |
| **CSS3** | Diseño visual, variables de estilo y componentes. |
| **JavaScript** | Navegación, renderizado, registros y lógica del temporizador. |
| **localStorage / sessionStorage** | Persistencia de registros, preferencias y estado de navegación. |
| **BroadcastChannel** | Comunicación entre pestañas compatibles del mismo origen. |
| **Web Audio API / Speech Synthesis API** | Señales sonoras e indicaciones por voz. |
| **SVG** | Iconografía de la interfaz. |

La tipografía **Sora** se carga mediante Google Fonts.

## Organización del código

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

La separación distingue **datos**, **lógica de entrenamiento y audio**, **temporizador**, **renderizado** e **inicialización de la aplicación**. Los archivos JavaScript se cargan como scripts clásicos mediante `defer`, en un orden definido desde `index.html`; **no utilizan módulos ES**. El proyecto no necesita compilación ni instalación de paquetes.

## Ejecutar localmente

1. Descargá o cloná el repositorio.
2. Abrí la carpeta del proyecto en VS Code.
3. Iniciá un servidor HTTP local desde esa carpeta. Por ejemplo, si tenés Python instalado:

   ```bash
   python -m http.server 8000
   ```

4. Abrí `http://localhost:8000` en el navegador.

También podés utilizar una extensión de servidor local en VS Code. No se requieren dependencias de Node.js.

## Datos y privacidad

Los registros y preferencias se guardan **en el navegador del dispositivo**. No existe una cuenta de usuario, un backend ni sincronización en la nube. Borrar los datos del sitio o cambiar de navegador puede hacer que se pierda el historial.

Los planes de entrenamiento y alimentación incluidos son contenido predefinido del proyecto; **no constituyen recomendaciones personalizadas**.

## Estado y próximos pasos

**Prototipo funcional en evolución.** La estructura original fue separada en archivos HTML, CSS y JavaScript para facilitar el mantenimiento. No hay una suite de pruebas automatizadas documentada.

Próximas mejoras que se están considerando, **no implementadas todavía**:

- Mejorar la precisión y recuperación del temporizador al regresar desde segundo plano.
- Revisar la persistencia de entrenamientos por fecha y el historial de actividad.
- Unificar componentes y estados visuales entre módulos.
- Evaluar una experiencia instalable como PWA.

**Limitación conocida:** los navegadores móviles pueden suspender JavaScript y audio cuando la página está en segundo plano o el dispositivo está bloqueado. No se garantiza que las alertas del temporizador se reproduzcan en esas condiciones.

## Sobre el proyecto

HYBRID HABITS explora cómo integrar **criterio de UX/UI y desarrollo frontend** en una herramienta de uso cotidiano: definir un alcance claro, diseñar una navegación comprensible y organizar una base de código que pueda evolucionar sin incorporar complejidad prematura.

---

**Proyecto personal · Diseño de producto + Frontend**

> **Licencia:** no se declara una licencia de reutilización en este README. Si decidís publicar una licencia, añadí el archivo `LICENSE` correspondiente y actualizá esta sección.
