import "./App.css";

// Components
import { Header } from "../header/Header";
import { Footer } from "../footer/Footer";
import { Partner } from "../partner/Partner";
import { BreadSection } from "../bread_crumber/bread";

// Pages
import { ShopPage } from "../../pages/shop/ShopPage";

function App() {
  return (
    <>
      <Header />
      <BreadSection />
      <ShopPage />
      <Partner />
      <Footer />
    </>
  );
}

export default App;