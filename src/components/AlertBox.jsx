import React from "react";
import "./AlertBox.css"; 
import { useSensor } from "../hooks/Sensor";
import { getAlert } from "../helpers/GetAlert"

function AlertBox() {
  const sensor = useSensor();
  const { alerta, clase } = getAlert( sensor );

  if(!sensor || !sensor.alerta) {
    return <p>Cargando registros...</p>; // No mostrar nada si no hay alerta
  }

  return (

    <div className={`alert-box ${clase}`}>
      <p>{alerta}</p>
    </div>
  );
}

export default AlertBox;
