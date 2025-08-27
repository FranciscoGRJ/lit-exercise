import { css } from "lit-element";

export default css`
  * {
    margin: 0px;
    padding: 0px;
  }

  h1 {
    font-size: 1.2rem;
  }

  header {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 16px;
    background-color: #061b2b;
    color: #f2f3f4;
  }

  header h1 {
    font-size: 2.4rem;
  }

  header img {
    width: 250px;
  }

  main {
    max-width: 90%;
    margin: 10px auto;
    display: flex;
    flex: auto;
    flex-direction: row;
    gap: 20px;
    justify-content: space-evenly;
  }

  li {
    margin: 2px;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    justify-content: center;
    align-items: center;
  }

  #characterData {
    max-width: 20rem;
    display: flex;
    flex-direction: column;
    gap: 12px;
    justify-content: center;
    align-items: center;
    background-color: #c9cdd1;
    padding: 1.5rem;
    border-radius: 16px;
    box-shadow: 0px 0px 18px 4px #1f1e1e;
  }

  #modalTitle {
    text-align: center;
  }

  #characterPortrait {
    width: 200px;
    display: flex;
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
