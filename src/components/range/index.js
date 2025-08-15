import { Container } from "./styles";

const Range = ({ children, background = "#28a137" }) => {
  return <Container $background={background}>{children}</Container>;
};

export default Range;
