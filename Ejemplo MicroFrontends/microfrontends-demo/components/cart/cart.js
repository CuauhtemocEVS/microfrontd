// microfrontends-demo/components/cart/cart.js
import { bus } from "../../shared/bus.js"; // 1: Para escuchar "cart:add" y emitir otros eventos si quisiéramos

class CartPanel extends HTMLElement {
  // 2: Estado del carrito y Shadow DOM
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.items = []; // 3: Arreglo de productos en carrito
    this.unsubscribe = () => {}; // 4: Para limpiar listener
  }

  connectedCallback() {
    // 5: Cargamos CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "./components/cart/cart.css";

    // 6: Contenedor del carrito
    this.container = document.createElement("aside");
    this.container.className = "cart";

    // 7: Inyectamos al Shadow DOM
    this.shadowRoot.append(link, this.container);

    // 8: Render inicial
    this.render();

    // 9: Escuchamos cuando productos emite "cart:add"
    this.unsubscribe = bus.on("cart:add", (ev) => {
      const { item } = ev.detail;          // 10: Obtenemos el producto
      this.items.push(item);               // 11: Lo añadimos al estado
      this.render();                       // 12: Re-renderizamos
    });
  }

  disconnectedCallback() {
    // 13: Quitamos listener si el componente sale del DOM
    this.unsubscribe();
  }

  // 14: Sumar precios del carrito
  get total() {
    return this.items.reduce((acc, it) => acc + it.price, 0);
  }

  // 15: Render del carrito (lista + total + botón "Vaciar")
  render() {
    this.container.innerHTML = `
      <h2>Carrito</h2>
      <ol class="list">
        ${this.items.map(it => `<li>${it.name} — $${it.price.toFixed(2)} MXN</li>`).join("")}
      </ol>
      <p class="total">Total: <strong>$${this.total.toFixed(2)} MXN</strong></p>
      <button class="clear" ${this.items.length === 0 ? "disabled" : ""}>Vaciar</button>
    `;

    // 16: Botón para vaciar carrito
    this.shadowRoot.querySelector(".clear").addEventListener("click", () => {
      this.items = [];   // 17: Vaciar estado
      this.render();     // 18: Re-render
      // 19: (Opcional) podríamos emitir un evento 'cart:cleared' si otro MF necesitara reaccionar
      // bus.emit("cart:cleared");
    });
  }
}

// 20: Registramos <cart-panel>
customElements.define("cart-panel", CartPanel);
