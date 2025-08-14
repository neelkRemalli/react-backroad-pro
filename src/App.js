import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import About from './components/About'
import Tours from "./components/Tour";
import Header from "./components/Header";
const App =() =>{
  return (
    <div className=" ">
    <Navbar />
    <Hero />
    <About />
    <Services />
    <Tours />
    <Header />
    </div>
  );
}

export default App;
