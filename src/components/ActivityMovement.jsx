
import "./Card.css";

function ActivityMovement() {
  return (
    <div className="cardMovement">
      <div className="movementTitle">
        <i class='bxrds  bx-pulse'></i> 
        <h2>Actividad & Movimiento</h2>
      </div>
      <div className="datesMovements">
        <div className="details">
          <p>Nivel de Actividad: </p><span className="warning">2%</span>

        </div>
        <div className="details">
          <p>Inclinaciones de Cabeza: </p><span className="success">+2</span>
        </div>
        <div className="details">
          <p>Ángulo de Inclinación: </p><span className="warning">20.5°</span>


        </div>
      </div>
    </div>


  );
}

export default ActivityMovement;
