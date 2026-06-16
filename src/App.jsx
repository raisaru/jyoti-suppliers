import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Hero from "./components/Home/Hero";
import Product from "./components/Home/Product";
import AboutSection from "./components/Home/AboutSection";
import SlideSwiper from "./components/Home/SlideSwiper";
import Count from "./components/Home/Count";
import Feature from "./components/Home/Feature";
import Accordion from "./components/Home/Accordion";
import Footer from "./components/common/Footer";
import Scroll from "./components/common/Scroll";
import PageProduct from "./pages/PageProduct";
import SingleProduct from "./pages/SingleProduct";

function Home() {
  return (
    <Scroll>
      <Header />

      <Hero
        title="Jyoti Suppliers"
        description={
          <>
            Every great journey needs a strong foundation. At{" "}
            <span>Jyoti Suppliers</span>, we provide the legendary materials
          </>
        }
        slides={[
          { id: 1, title: "" },
          { id: 2, title: "" }
        ]}
      // slides={[
      //   { id: 1, title: "Slide One" },
      //   { id: 2, title: "Slide Two" }
      // ]}
      />

      <SlideSwiper />
      <Product />
      <Count />
      <Feature />
      <Accordion />
      <Footer />
    </Scroll>
  );
}

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/product" element={<PageProduct />} />
//         <Route path="/product/:id" element={<SingleProduct />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
function App() {
  return (
    <BrowserRouter>
      <Scroll>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/product" element={<PageProduct />} />
          <Route path="/product/:id" element={<SingleProduct />} />

        </Routes>
      </Scroll>
    </BrowserRouter>
  );
}

export default App;

export async function getStaticProps() {
  const res = await fetch(
    "http://localhost/jyoti/wp-json/wp/v2/posts"
  );

  const posts = await res.json();

  return {
    props: {
      posts,
    },
  };
}



