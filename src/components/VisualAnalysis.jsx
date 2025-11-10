import React from "react";
import "./Card.css";


function VisualAnalysis() {
  return (
    <div className="cardVisual">
      <div className="visualTitle">
        <i class='bxrds  bx-eye-alt'></i> 
        <h2>Análisis Visual</h2>
      </div>
      <div className="datesVisuals">
        <div className="details">
          <p>Ojos Abiertos: </p><span className="danger">12%</span>

        </div>
        <div className="details">
          <p>EAR (Eye Aspect Ratio): </p><span className="danger">0.18</span>

        </div>
        <div className="details">
          <p>Bostezo Detectado: </p><span className="success">NO</span>

        </div>
      </div>
    </div>
  );
}

export default VisualAnalysis;
