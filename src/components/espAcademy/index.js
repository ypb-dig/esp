import { Description } from "./styles";

import Container from "../container";
import Range from "../range";

import Image from "../../images/esp-academy.png";
import Image2 from "../../images/esp-academy2.jpg";
import Image3 from "../../images/logo-academy.svg";

const EspAcademy = () => {
  return (
    <Container
      backgroundImage={Image2}
      id="academy"
      backgroundPosition="bottom"
    >
      <img src={Image} alt="imagem" />
      <Description>
        <img src={Image3} alt="logo" />

        <p>
          A{" "}
          <Range background="">
            <span>ESP Academy</span>
          </Range>{" "}
          é um curso imersivo com foco na nossa metodologia para educadores
          físicos e professores que buscam atualização, prática e novos olhares
          sobre o ensino esportivo.
        </p>
        <p>
          Acontece duas vezes por ano, em janeiro e julho e é aberto a todos os
          profissionais da área, professores da ESP ou de outras escolas, além
          de estudantes de Educação Física!
        </p>
      </Description>
    </Container>
  );
};

export default EspAcademy;
