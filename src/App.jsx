import React from "react";
import "./App.css";
import FusionScore from "./components/FusionScore";
import VisualAnalysis from "./components/VisualAnalysis";
import VitalSigns from "./components/VitalSigns";
import ActivityMovement from "./components/ActivityMovement";
import AlertBox from "./components/AlertBox";

function App() {
  return (
    <div className="app">
      <div className="device">
        <div className="deviceId">
          <h1>Monitor de Seguridad del Conductor</h1>
          <p>
            Dispositivo: <span>esp_gateway_q1</span> | Última actualización: <span>29/10/2025, 17:30:15</span>
          </p>
        </div>
        <div className="scoreDevice">
          <FusionScore />
        </div>



      </div>


      <div className="cards-container">
        <VisualAnalysis />
        <VitalSigns />
        <ActivityMovement />
      </div>

      <AlertBox />
    </div>
  );
}

export default App;
