import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
// import Products from "./components/Products.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <Hero />
      {/* <Products /> */}
      <Footer />
    </div>
  );
}
