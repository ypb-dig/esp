import { useState } from "react";

import Slide from "../slide";
import Range from "../range";

import { Album, Container, Content } from "./styles";

import Image from "../../images/Group 16.png";
import Image2 from "../../images/Group 17.png";
import Image3 from "../../images/Group 18.png";
import Image4 from "../../images/Group 19.png";

import image1 from "../../images/images1/CAPA.jpg";
import image2 from "../../images/images1/DJI_20240907101936_0057_D_RIGANTI.jpg";
import image3 from "../../images/images1/ESP-08.jpg";
import image4 from "../../images/images1/ESP-08_.jpg";
import image5 from "../../images/images1/ESP-13.jpg";
import image6 from "../../images/images1/ESP-25.05.jpg";
import image7 from "../../images/images1/Edit-1-Sub-9-8-(1).jpg";
import image8 from "../../images/images1/IMG_6813.jpg";

import image9 from "../../images/images2/CAPA.jpg";
import image10 from "../../images/images2/PJR00744-(1).jpg";
import image11 from "../../images/images2/PJR01361.jpg";
import image12 from "../../images/images2/PJR03908.jpg";
import image13 from "../../images/images2/PJR04445.jpg";
import image14 from "../../images/images2/PJR06309.jpg";
import image15 from "../../images/images2/PJR06825.jpg";
import image16 from "../../images/images2/PJR07663.jpg";
import image17 from "../../images/images2/PJR08275.jpg";
import image18 from "../../images/images2/PJR08408.jpg";
import image19 from "../../images/images2/PJR09326.jpg";

import image20 from "../../images/images3/CAPA.jpg";
import image21 from "../../images/images3/20240907_a7s3Riganti3761.00_00_59_015.jpg";
import image22 from "../../images/images3/A6706588.jpg";
import image23 from "../../images/images3/A7S05482.jpg";
import image24 from "../../images/images3/A7S05729.jpg";
import image25 from "../../images/images3/A7S07436.jpg";
import image26 from "../../images/images3/A7S07516.jpg";
import image27 from "../../images/images3/A7S07969.jpg";
import image28 from "../../images/images3/DSC01786.jpg";

import image29 from "../../images/images4/CAPA.jpg";
import image30 from "../../images/images4/A6706539.jpg";
import image31 from "../../images/images4/A7S02071.jpg";
import image32 from "../../images/images4/A7S02075.jpg";
import image33 from "../../images/images4/A7S02304.jpg";
import image34 from "../../images/images4/DSC09381.jpg";
import image35 from "../../images/images4/DSC09510.jpg";
import image36 from "../../images/images4/DSC09947.jpg";

const images1 = [
  {
    index: 1,
    image: image1,
  },
  {
    index: 2,
    image: image2,
  },
  {
    index: 3,
    image: image3,
  },
  {
    index: 4,
    image: image4,
  },
  {
    index: 5,
    image: image5,
  },
  {
    index: 6,
    image: image6,
  },
  {
    index: 7,
    image: image7,
  },
  {
    index: 8,
    image: image8,
  },
];

const images2 = [
  {
    index: 1,
    image: image9,
  },
  {
    index: 2,
    image: image10,
  },
  {
    index: 3,
    image: image11,
  },
  {
    index: 4,
    image: image12,
  },
  {
    index: 5,
    image: image13,
  },
  {
    index: 6,
    image: image14,
  },
  {
    index: 7,
    image: image15,
  },
  {
    index: 8,
    image: image16,
  },
  {
    index: 9,
    image: image17,
  },
  {
    index: 10,
    image: image18,
  },
  {
    index: 11,
    image: image19,
  },
];

const images3 = [
  {
    index: 1,
    image: image20,
  },
  {
    index: 2,
    image: image21,
  },
  {
    index: 3,
    image: image22,
  },
  {
    index: 4,
    image: image23,
  },
  {
    index: 5,
    image: image24,
  },
  {
    index: 6,
    image: image25,
  },
  {
    index: 7,
    image: image26,
  },
  {
    index: 8,
    image: image27,
  },
  {
    index: 9,
    image: image28,
  },
];

const images4 = [
  {
    index: 1,
    image: image29,
  },
  {
    index: 2,
    image: image30,
  },
  {
    index: 3,
    image: image31,
  },
  {
    index: 4,
    image: image32,
  },
  {
    index: 5,
    image: image33,
  },
  {
    index: 6,
    image: image34,
  },
  {
    index: 7,
    image: image35,
  },
  {
    index: 8,
    image: image36,
  },
];

const Gallery = () => {
  const [showAlbum, setShowAlbum] = useState(false);
  const [images, setImages] = useState(images1);

  const handleImages = (images) => {
    setImages(images);
    setShowAlbum(true);
  };

  return (
    <Container>
      <Content>
        <Range>
          <h1>GALERIA</h1>
        </Range>

        <div>
          <Album onClick={() => handleImages(images1)}>
            <img src={Image} alt="imagem" />
            <span>Arena Ibirapuera</span>
          </Album>
          <Album onClick={() => handleImages(images2)}>
            <img src={Image2} alt="imagem" />
            <span>Real Madrid Challenge</span>
          </Album>
          <Album onClick={() => handleImages(images3)}>
            <img src={Image3} alt="imagem" />
            <span>ESP Experience</span>
          </Album>
          <Album onClick={() => handleImages(images4)}>
            <img src={Image4} alt="imagem" />
            <span>ESP Social</span>
          </Album>
        </div>

        <Slide
          showAlbum={showAlbum}
          setShowAlbum={setShowAlbum}
          images={images}
        />
      </Content>
    </Container>
  );
};

export default Gallery;
