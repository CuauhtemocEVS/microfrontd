// microfrontends-demo/shared/bus.js

// 1: Creamos un objeto global (en window) que actuará como bus de eventos
export const bus = {
  // 2: Enviar un evento (nombre + payload de datos)
  emit(type, detail) {
    // 3: Disparamos un CustomEvent a nivel de window para que cualquiera pueda escucharlo
    window.dispatchEvent(new CustomEvent(type, { detail }));
  },
  // 4: Escuchar un evento
  on(type, handler) {
    // 5: Registramos un listener y devolvemos una función para desuscribirse
    window.addEventListener(type, handler);
    return () => window.removeEventListener(type, handler);
  }
};

// 6: Exponemos el bus en window solo con fines didácticos (opcional)
window.__BUS__ = bus;
