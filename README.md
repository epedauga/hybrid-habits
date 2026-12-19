# HYBRID HABITS

Aplicación web personal diseñada para uso móvil, con un ancho máximo de 480 px incluso en escritorio.

## Funcionalidades

- Rutina semanal con distintos planes y registro de ejercicios.
- Consulta de dos planes de alimentación incluidos en el proyecto.
- Registro local de sueño e historial.
- Temporizador de intervalos y cuenta regresiva con audio.

## Tecnologías

HTML5, CSS3 y JavaScript sin frameworks. Usa almacenamiento del navegador (`localStorage` y `sessionStorage`), SVG, Web Audio API, Speech Synthesis API y BroadcastChannel. La fuente Sora se solicita a Google Fonts.

## Ejecutar

Podés abrir `index.html` directamente en un navegador moderno o servir el directorio con un servidor HTTP local:

```bash
python -m http.server 8000
```

Luego abrir `http://localhost:8000`.

## Estructura

```text
index.html
css/
  tokens.css      # Variables visuales y temas
  styles.css      # Estilos de la interfaz
js/
  data/plans.js   # Rutinas y planes de alimentación
  core/workout.js # Planes de entrenamiento, fechas y almacenamiento
  core/audio.js   # Alertas de audio y voz
  modules/timer.js # Estado y lógica del temporizador
  modules/views.js # Renderizado de las pantallas
  app.js          # Navegación, eventos y arranque
```

Los scripts se cargan en orden y comparten el ámbito global del navegador para conservar la compatibilidad con los eventos del HTML original. No se requiere compilación.

## Datos y privacidad

Los registros quedan en el almacenamiento local del navegador: no se sincronizan entre dispositivos. Limpiar los datos del sitio puede eliminar el historial. Antes de publicar un repositorio público, revisá que los planes y las rutinas incluidos no contengan información personal que prefieras mantener privada.

## Estado

Refactor estructural del prototipo original. Se preservó la lógica existente; aún no se dispone de pruebas automatizadas.
