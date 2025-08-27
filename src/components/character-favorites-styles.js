import { css } from "lit-element";

export default css`
  #favoritesModal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #c9cdd1;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0px 0px 18px 4px #1f1e1e;
    z-index: 999;
  }

  button {
    display: flex;
    justify-content: space-evenly;
    gap: 12px;
    padding: 4px;
    border-radius: 4px;
    background-color: #a9acaeff;
  }
`;
