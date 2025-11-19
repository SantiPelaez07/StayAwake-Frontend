import React from "react";
import "./Card.css";
import { useData} from "../hooks/UseData";


function VisualAnalysis() {
    const data = useData();

    if(!data) return <p>Cargando...</p>;

  return (
    <div className="cardVisual">
      <div className="visualTitle">
        <i class='bxrds  bx-eye-alt'></i>  
        <h2>Análisis Visual</h2>
      </div>
      <div className="datesVisuals">
        <div className="details">
          <p>Ojos Abiertos: </p><span className="danger">{ data.contadores.parpadeos_largos }%</span>

        </div>
        <div className="details">
          <p>EAR (Eye Aspect Ratio): </p><span className="danger">0.18</span>

        </div>
        <div className="details">
          <p>Bostezos Detectados: </p><span className="success">{ data.contadores.bostezos }</span>

        </div>
      </div>
    </div>
  );
}

export default VisualAnalysis;
