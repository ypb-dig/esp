import { Container, ImageOne, ImageResponsive } from "./styles";

import ImageBanner from "../../images/banner.jpg";
import ImageBanner2 from "../../images/banner2.jpg";

const Banner = () => {
  return (
    <Container>
      <ImageOne src={ImageBanner} alt="banner" />
      <ImageResponsive src={ImageBanner2} alt="banner" />
    </Container>
  );
};

export default Banner;
