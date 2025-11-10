import React from "react";
import "./Card.css";

function VitalSigns() {

  return (
    <div className="cardVital">
      <div className="vitalTitle">
        <i class='bxrds  bx-heart'></i> 
        <h2>Signos Vitales</h2>
      </div>
      <div className="datesVitals">
        <div className="details">
          <p>Frecuencia Cardíaca: </p><span className="warning">58 BPM</span>

        </div>
        <div className="details">
          <p>Saturación O₂: </p><span className="success">96%</span>

        </div>
        <div className="details">
          <p>Temperatura: </p><span className="success">36.3 °C</span>

        </div>
      </div>
    </div>
  );
}

export default VitalSigns;
