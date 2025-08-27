import { LitElement, html } from "lit-element";
import styles from "./home-page-styles"

class HomePage extends LitElement {
  static get styles() {
    return [styles]
  }

  static get properties() {
    return {}
  }

  constructor() {
    super()
  }

  render() {
    return html`
      <header>
        <img src="../../public/logotype.png" />
        <h1>Training</h1>
      </header>
      <main>
        <section>
          <h1>Requisitos minimos</h1>
          <ul>
            <li>Realizar una petición al siguiente <a href="https://rickandmortyapi.com/api/character/" target="_blank" rel="noopener noreferrer">endpoint</a> para obtener una lista de personajes</li>
            <li>Renderizar en un componente llamado character-data la image y nombre de cada personaje</li>
            <li>Cuando se haga clic en la imagen del personaje, se debe mostrar un modal con datos más detallados del personaje</li>
          </ul>
        </section>
        <section>
          <h1>Requisitos deseables</h1>
          <ul>
            <li>En el componente character-data, agregar un botón que permita añadir y eliminar el personaje a una lista de favoritos</li>
            <li>Crear un botón que muestre la lista de favoritos</li>
            <li>La lista de favoritos debe ser un nuevo componente llamaddo character-favorites</li>
            <li>Poder eliminar personajes desde la lista de favoritos</li>
            <li>Al dar clic en un personaje desde la lista de favoritos, se debe mostrar el modal con el detalle del personaje</li>
          </ul>
        </section>
      </main>
    `
  }
}

customElements.define("home-page", HomePage)