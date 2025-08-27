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
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #061B2B;
    color: #F2F3F4;
  }

  header img {
    width: 200px;
  }

  main {
    max-width: 90%;
    margin: 0px auto;
  }

  section {
    margin-top: 20px;
  }
`