import React from "react";
import "./FusionScore.css";

function FusionScore() {
  return (
    <div className="fusion-container">
      <div className="circle">
        <svg className="progress-ring" width="160" height="160">
          <circle className="ring-bg" cx="80" cy="80" r="70" />
          <circle className="ring-progress" cx="80" cy="80" r="70" />
        </svg>
        <span className="score">72%</span>
      </div>
      <button className="alert-btn">⚠️ ALERTA DETECTADA</button>
    </div>
  );
}

export default FusionScore;
