import Range from "../range";
import Container from "../container";

import { Description } from "./styles";

import Image from "../../images/social.svg";
import Image2 from "../../images/social2.png";
import Image3 from "../../images/social3.jpg";

const EspSocial = () => {
  return (
    <Container
      backgroundImage={Image3}
      id="social"
      padding="50px 20px 0px 20px"
    >
      <img src={Image2} alt="imagem" />
      <Description>
        <img src={Image} alt="imagem" />
        <p>
          Acreditamos no esporte como agente de mudança. Por isso, a{" "}
          <strong>
            <Range background="">
              <span>ESP Social</span>
            </Range>
          </strong>{" "}
          apoia projetos sociais, ONGs e instituições que compartilham valores
          do bem e incentivam o futebol como ferramenta de transformação.
        </p>
      </Description>
    </Container>
  );
};

export default EspSocial;
