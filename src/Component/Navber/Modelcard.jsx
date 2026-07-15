import React, { useState } from "react";

const Modelcard = ({ model, carts,setcarts }) => {
 const [issubsribe, setissubsribe] = useState(false);
 const handlesubscription =()=>{
    setissubsribe(true);
    setcarts([...carts, model]);

 }
  return (
    <div className="items-center rounded-3xl   justify-center item-center ">
      <div>
        <img className="h-40 w-40 object-contain" src={model.image} />
      </div>
      <div>
        <h2 className="text-3xl font-bold">{model.title}</h2>
      </div>
      <div>
        <p>{model.description}</p>
      </div>
      <div>${model.price}</div>.<div>{model.status}</div>
      <div>
        <button className="btn bg-amber-800 text-white" onClick={handlesubscription}>
          {issubsribe ? "Subscribed" : "Subscribe Now"}
        </button>
      </div>
    </div>
  );
};

export default Modelcard;
