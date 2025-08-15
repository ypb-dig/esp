import Header from "./components/header";
import Banner from "./components/banner";
import EspEvolution from "./components/espEvolution";
import RealMadrid from "./components/realMadrid";
import EspAcademy from "./components/espAcademy";
import WorldChallenge from "./components/worldChallenge";
import EspSocial from "./components/espSocial";
import Esp from "./components/esp";
import Gallery from "./components/gallery";
import Footer from "./components/footer";

function App() {
  return (
    <div style={{ position: "relative" }}>
      <Header />
      <Banner />
      <EspEvolution />
      <RealMadrid />
      <WorldChallenge />
      <EspAcademy />
      <Esp />
      <EspSocial />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
