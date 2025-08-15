import { Content } from "./styles";

const Container = ({
  backgroundImage,
  children,
  id,
  backgroundPosition,
  flexDirection = "column-reverse",
  padding,
}) => {
  return (
    <Content
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: backgroundPosition,
        padding: padding,
      }}
      id={id}
      $flexDirection={flexDirection}
    >
      <div className="container">{children}</div>
    </Content>
  );
};

export default Container;
