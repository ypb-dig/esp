import { useState } from "react";

import { Container, Content, IconClose } from "./styles";

import Icon from "../../images/icons/close.svg";

const Slide = ({ images, showAlbum, setShowAlbum }) => {
  const [index, setIndex] = useState(0);

  const close = () => {
    setIndex(0);
    setShowAlbum(false);
  };

  return (
    <Container style={{ display: showAlbum ? "flex" : "none" }}>
      <Content>
        <IconClose src={Icon} onClick={() => close()} />
        <button
          onClick={() =>
            setIndex((index) => (index === 0 ? images.length - 1 : index - 1))
          }
        >
          {"<"}
        </button>
        <div>
          <img src={images[index].image} alt="imagem" />
        </div>
        <button
          onClick={() =>
            setIndex((index) => (index === images.length - 1 ? 0 : index + 1))
          }
        >
          {">"}
        </button>
      </Content>
    </Container>
  );
};

export default Slide;
