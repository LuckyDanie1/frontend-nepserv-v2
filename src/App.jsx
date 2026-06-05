import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Partners from "./pages/partners";
import Products from "./pages/Products";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />
      <section id="home">
        <Home />
      </section>
      <Services />
      <section id="about">
        <About />
      </section>
      <section id="partners">
        <Partners />
      </section>
      <section id="products">
        <Products />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  );
}

export default App;
