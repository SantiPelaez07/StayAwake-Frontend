
import "./Card.css";
import { useData} from "../hooks/UseData";

function ActivityMovement() {

  const data = useData();

  return (
    <div className="cardMovement">
      <div className="movementTitle">
        <i class='bxrds  bx-pulse'></i> 
        <h2>Actividad & Movimiento</h2>
      </div>
      <div className="datesMovements">
        <div className="details">
          <p>Nivel de Fatiga: </p><span className="warning">{ data.nivel_fatiga }%</span>

        </div>
        <div className="details">
          <p>Inclinaciones de Cabeza: </p><span className="success">+{ data.contadores.cabeceos }</span>
        </div>
        <div className="details">
          <p>Ángulo de Inclinación: </p><span className="warning">20.5°</span>


        </div>
      </div>
    </div>


  );
}

export default ActivityMovement;
