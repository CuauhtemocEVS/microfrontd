// microfrontends-demo/components/header/header.js
import { bus } from "../../shared/bus.js"; // 1: Importamos el bus para emitir eventos

// 2: Definimos una clase para nuestro elemento personalizado
class AppHeader extends HTMLElement {
  // 3: Constructor: preparamos Shadow DOM para aislar estilos/markup
  constructor() {
    super();                                 // 4: Llamamos al constructor de HTMLElement
    this.attachShadow({ mode: "open" });     // 5: Creamos el Shadow Root (visible para inspección)
  }

  // 6: Se ejecuta cuando el elemento se agrega al DOM
  connectedCallback() {
    // 7: Creamos un <link> a la hoja de estilos del componente
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "./components/header/header.css";

    // 8: Marcado HTML del header
    const wrapper = document.createElement("header");
    wrapper.innerHTML = `
      <div class="brand">🧩 Micro-frontends Shop</div>
      <label class="search">
        <span>🔎</span>
        <input type="search" placeholder="Buscar productos..." />
      </label>
    `;

    // 9: Inyectamos CSS y HTML al Shadow DOM
    this.shadowRoot.append(link, wrapper);

    // 10: Escuchamos cambios del input para filtrar productos
    const input = this.shadowRoot.querySelector("input");
    input.addEventListener("input", (e) => {
      // 11: Emitimos el evento 'search:query' con el texto actual
      bus.emit("search:query", { q: e.target.value.trim().toLowerCase() });
    });
  }
}

// 12: Registramos la etiqueta <app-header>
customElements.define("app-header", AppHeader);
