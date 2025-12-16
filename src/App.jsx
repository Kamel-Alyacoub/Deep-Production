// import Button from "./components/Button";
import ButtonGradient from "./assets/svg/ButtonGradient";
import Header from "./components/Header";
import Deep from "./components/Deep";
import Benefits from "./components/Benefits.jsx";
import AboutUs from "./components/AboutUs.jsx";
import OurLocation from "./components/OurLocation.jsx";
import Navbar from "./components/Navbar.jsx";

const App =() => {
  return(
  <>
   <div className="pt-[4.75 rem] lg:pt-[5.25rem] overflow-hidden">
    <Header/>
    <Deep/>
    <Benefits/>
    <AboutUs/>
    <OurLocation/>
    <section id="Contact Us">
      <Navbar/>
    </section>
   </div>
    <ButtonGradient/>
  </>
  );
}
export default App;
