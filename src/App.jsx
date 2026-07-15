import { useState } from "react";
import "./App.css";
import Banner from "./Component/Navber/Banner/Banner";
import Footer from "./Component/Navber/Footer/Footer";
import Model from "./Component/Navber/model/Model";
import NavBar from "./Component/Navber/Navber";
import Cart from "./Component/Navber/cart/Cart";
import Modelcard from "./Component/Navber/Modelcard";

const getmodels = async () => {
  const res = await fetch("/Model.json");
  return res.json();
};
const modelpromise = getmodels();

function App() {
  const [actives, setactives] = useState("model");
  const [carts, setcarts] = useState([]);
  console.log(carts);

  return (
    <>
      <NavBar />
      <Banner />

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center">
        <input
          type="radio"
          name="my_tabs_1"
          className="tab"
          aria-label="Model"
          defaultChecked
          onClick={() => setactives("model")}
        />

        <input
          type="radio"
          name="my_tabs_1"
          className="tab"
          aria-label="cart"
          onClick={() => setactives("cart")}
        />
      </div>
      {actives === "model" && (
        <Model modelpromise={modelpromise} carts={carts} setcarts={setcarts} />
      )}
      {actives === "cart" && <Cart carts={carts} />}
      <Footer />
    </>
  );
}

export default App;
