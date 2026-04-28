// microfrontends-demo/components/footer/footer.js

class AppFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }); // 1: Shadow DOM para aislar estilos
  }

  connectedCallback() {
    // 2: Cargamos CSS del footer
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "./components/footer/footer.css";

    // 3: Marcado del footer
    const el = document.createElement("footer");
    el.innerHTML = `
      <small>Hecho con 🧩 Micro-frontends • Ejemplo didáctico</small>
    `;

    // 4: Insertamos CSS + HTML en el Shadow DOM
    this.shadowRoot.append(link, el);
  }
}

// 5: Registramos <app-footer>
customElements.define("app-footer", AppFooter);
