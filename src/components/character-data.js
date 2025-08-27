import { html, LitElement } from "lit-element";
import styles from "./character-data-styles";
import "./character-favorites";

class CharacterData extends LitElement {
  static get styles() {
    return [styles];
  }

  static get properties() {
    return {
      characterList: { type: Array, attribute: true, reflect: true },
      hasFetched: { type: Boolean, attribute: true, reflect: true },
      selectedCharacter: { type: Object, attribute: true, reflect: true },
      favorites: { type: Array, attribute: true, reflect: true },
    };
  }

  // Get the name of the component
  static get is() {
    return "character-data";
  }

  constructor() {
    super();
    this.characterList = [];
    this.hasFetched = false;
    this.selectedCharacter = null;
    this.favorites = [];
  }

  // Call to the API
  async getCharacterData() {
    let characterList = await fetch(
      "https://rickandmortyapi.com/api/character/"
    ).then((response) => response.json());

    this.characterList = characterList.results;
  }

  update(changedProps) {
    super.update(changedProps);
    if (!this.hasFetched) {
      this.hasFetched = true;
      this.getCharacterData();
    }
  }

  selectCharacter(char) {
    this.selectedCharacter = char;
  }

  toggleFavorite(char) {
    const exist = this.favorites.find((fav) => fav.id === char.id);

    exist
      ? (this.favorites = this.favorites.filter((fav) => fav.id !== char.id))
      : (this.favorites = [...this.favorites, char]);
  }

  render() {
    return html`<header>
        <img src="../../public/Rick_and_Morty.svg" />
        <h1>Character List</h1>
        <button
          @click=${() =>
            (this.shadowRoot.querySelector("character-favorites").open = true)}
        >
          Show favorites
        </button>
      </header>
      <main>
        <section>
          <h1>Select a character from the list</h1>
          <p>
            ${this.characterList.map(
              (char) =>
                html`<li @click=${() => this.selectCharacter(char)}>
                  ${char.name}
                </li>`
            )}
          </p>
        </section>
        <section id="characterData">
          ${this.selectedCharacter
            ? html`
                <h1 id="modalTitle">${this.selectedCharacter.name}</h1>
                <img
                  id="characterPortrait"
                  src=" ${this.selectedCharacter.image}"
                />
                <button
                  id="favouriteBtn"
                  type="button"
                  @click=${() => this.toggleFavorite(this.selectedCharacter)}
                >
                  <img
                    id="favourite"
                    src=${this.favorites.some(
                      (fav) => fav.id === this.selectedCharacter.id
                    )
                      ? "../../public/favoriteChecked.svg"
                      : "../../public/favoriteUnchecked.svg"}
                  />
                  <p>Favorite</p>
                </button>
                <p>Status: ${this.selectedCharacter.status}</p>
                <p>Gender: ${this.selectedCharacter.gender}</p>
                <p>Species: ${this.selectedCharacter.species}</p>
                <p>Type: ${this.selectedCharacter.type}</p>
                <p>Origin: ${this.selectedCharacter.origin.name}</p>
                <p>Location: ${this.selectedCharacter.location.name}</p>
              `
            : html`<p>Select a character</p>`}
        </section>
      </main>
      <character-favorites
        .favorites=${this.favorites}
        @favorite-selected=${(e) => this.selectCharacter(e.detail)}
      ></character-favorites> `;
  }
}

customElements.define(CharacterData.is, CharacterData);
