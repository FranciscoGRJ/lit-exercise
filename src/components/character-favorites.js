import { LitElement, html } from "lit-element";
import styles from "./character-favorites-styles";

class CharacterFavorites extends LitElement {
  static get styles() {
    return [styles];
  }
  static get properties() {
    return {
      favorites: { type: Array },
      open: { type: Boolean },
    };
  }

  constructor() {
    super();
    this.favorites = [];
    this.open = false;
  }

  selectFavorite(char) {
    this.dispatchEvent(
      new CustomEvent("favorite-selected", {
        detail: char,
        bubbles: true,
        composed: true,
      })
    );
    this.open = false;
  }

  render() {
    if (!this.open) return html``;

    return html`
      <div id="favoritesModal">
        <h2>Favorites</h2>
        ${this.favorites.length > 0
          ? html`
              <ul>
                ${this.favorites.map(
                  (char) => html`
                    <li @click=${() => this.selectFavorite(char)}>
                      ${char.name}
                    </li>
                  `
                )}
              </ul>
            `
          : html`<p>No favorites added</p>`}
        <button @click=${() => (this.open = false)}>Close</button>
      </div>
    `;
  }
}

customElements.define("character-favorites", CharacterFavorites);
