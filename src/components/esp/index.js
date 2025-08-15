import Container from "../container";
import Range from "../range";

import { Information } from "./styles";

import Image from "../../images/image.jpg";
import Image2 from "../../images/image2.png";
import Image3 from "../../images/image3.svg";

const Esp = () => {
  return (
    <Container backgroundImage={Image} id="esp">
      <Information>
        <img src={Image3} alt="imagem" />
        <p>
          Muito mais que treino! <br /> A{" "}
          <Range>
            <span>ESP Experience</span>
          </Range>{" "}
          é um programa especial com atividades diferentes das rotinas
          convencionais, unindo treino técnico, tático e muita diversão.
        </p>
        <p>
          Acontece nos melhores hotéis, clubes e arenas do país e é aberto para
          alunos e não alunos.
        </p>
      </Information>

      <img src={Image2} alt="imagem" />
    </Container>
  );
};

export default Esp;
