import { Description } from "./styles";

import Container from "../container";
import Range from "../range";

import Image from "../../images/world-challenge.jpg";
import Image2 from "../../images/world-challenge2.png";

const WorldChallenge = () => {
  return (
    <Container backgroundImage={Image} padding="100px 20px">
      <Description>
        <Range>
          <h1>
            WORLD CHALLENGE <br />
            CHAMPIONS 2025
          </h1>
        </Range>

        <p>
          Em 2025, a ESP participou pela primeira vez do World Challenge,
          torneio oficial da Fundação Real Madrid.
        </p>
        <p>
          Nossas categorias Sub-10, Sub-12 e Sub-14 chegaram à final, e campeões
          na Sub-10, direto do CT do Real Madrid!
        </p>

        <a href="https://www.instagram.com/reel/DI1lTDEOHeG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA%3D%3D">
          CLIQUE AQUI E VEJA COMO FOI!
        </a>
      </Description>

      <img src={Image2} alt="imagem" />
    </Container>
  );
};

export default WorldChallenge;
