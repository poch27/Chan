import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Visit from "@/components/sections/Visit";
import OrderPay from "@/components/sections/OrderPay";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

function Divider() {
  return (
    <div className="container">
      <div className="divider" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Menu />
        <Divider />
        <Gallery />
        <Divider />
        <Visit />
        <Divider />
        <OrderPay />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
