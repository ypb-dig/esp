import Container from "../container";
import Range from "../range";

import { Description } from "./styles";

import Image from "../../images/logo-caioba-realmadrid.svg";
import Image2 from "../../images/realmadrid.jpg";

const RealMadrid = () => {
  return (
    <Container
      backgroundImage={Image2}
      id="realmadrid"
      flexDirection=""
      padding="100px 20px"
    >
      <img alt="logo" src={Image} />

      <Description>
        <Range>
          <h1>UMA PARCERIA QUE TRANSFORMA.</h1>
        </Range>
        <p>
          A ESP tem orgulho de caminhar lado a lado com a{" "}
          <strong>Fundação Real Madrid</strong>— uma união que não só chama
          atenção, mas que{" "}
          <strong>faz a diferença na formação dos nossos alunos.</strong>
        </p>
        <p>
          De um lado, a metodologia da ESP, criada por{" "}
          <strong>Caio Ribeiro</strong> e <strong>Denilson Show</strong>, cheia
          de prática, vivência e propósito.
        </p>
        <p>
          Do outro, a Fundação Real Madrid, referência mundial no
          desenvolvimento técnico e tático de jovens atletas. Juntas, essas duas
          forças unem experiências e valores para oferecerem{" "}
          <strong>um ensino mais completo, humano e transformador</strong>,
          dentro e fora das quatro linhas.Mais do que futebol: uma verdadeira
          escola para a vida.
        </p>
      </Description>
    </Container>
  );
};

export default RealMadrid;
