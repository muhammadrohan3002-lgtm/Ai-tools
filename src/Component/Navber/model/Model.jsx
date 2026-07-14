import React, { use } from "react";
import Modelcard from "../Modelcard";

const Model = ({ modelpromise }) => {
  const models = use(modelpromise);
  console.log(models);
  return (
    <div className="grid lg: grid-cols-4 sm:grid-cols-4 gap-5 ml-10">
      {models.map((model) => (
       <Modelcard key={model.id} model={model}/>
      ))}
    </div>
  );
};

export default Model;
