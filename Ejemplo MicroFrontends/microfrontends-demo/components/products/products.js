// microfrontends-demo/components/products/products.js
import { bus } from "../../shared/bus.js"; // 1: Bus para escuchar búsqueda y emitir "add-to-cart"

// 2: Datos de ejemplo (en una app real vendrían de una API)
const CATALOG = [
  { id: 1, name: "Filtro de aceite", price: 120 },
  { id: 2, name: "Bujía premium",   price: 95  },
  { id: 3, name: "Aceite 5W-30",    price: 280 },
  { id: 4, name: "Balatas",         price: 420 },
  { id: 5, name: "Lámpara LED",     price: 150 },
];

class ProductsList extends HTMLElement {
  // 3: Preparamos estado interno y Shadow DOM
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.query = "";       // 4: Texto actual de búsqueda
    this.unsubscribe = () => {}; // 5: Para limpiar listeners
  }

  connectedCallback() {
    // 6: Cargamos el CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "./components/products/products.css";

    // 7: Contenedor principal
    this.container = document.createElement("section");
    this.container.className = "products";

    // 8: Inyectamos en Shadow DOM
    this.shadowRoot.append(link, this.container);

    // 9: Render inicial (sin filtro)
    this.render();

    // 10: Escuchar cambios de búsqueda desde el header
    this.unsubscribe = bus.on("search:query", (ev) => {
      this.query = ev.detail.q; // 11: Guardamos texto
      this.render();            // 12: Re-renderizamos lista filtrada
    });
  }

  disconnectedCallback() {
    // 13: Limpieza de listener al sacar el componente del DOM
    this.unsubscribe();
  }

  // 14: Renderiza la lista (filtrando por "query")
  render() {
    // 15: Filtrado simple: nombre incluye query
    const filtered = CATALOG.filter(p =>
      p.name.toLowerCase().includes(this.query)
    );

    // 16: Generamos tarjetas de producto con botón "Añadir"
    this.container.innerHTML = `
      <h2>Productos</h2>
      <div class="grid">
        ${filtered.map(p => `
          <article class="card">
            <div class="title">${p.name}</div>
            <div class="price">$${p.price.toFixed(2)} MXN</div>
            <button data-id="${p.id}">Añadir al carrito</button>
          </article>
        `).join("")}
      </div>
      ${filtered.length === 0 ? `<p class="empty">No hay resultados.</p>` : ""}
    `;

    // 17: Conectamos click de cada botón para emitir "cart:add"
    this.shadowRoot.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id")); // 18: Obtenemos ID del producto
        const item = CATALOG.find(p => p.id === id);    // 19: Buscamos el objeto
        bus.emit("cart:add", { item });                 // 20: Emitimos evento al bus
      });
    });
  }
}

// 21: Registramos <products-list>
customElements.define("products-list", ProductsList);
