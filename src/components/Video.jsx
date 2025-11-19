import {  useVideoFeed } from "../hooks/VideoFrame";

export default function VideoMonitor() {
    const { frame } = useVideoFeed();

    return (
        <div>
            <h2>Monitoreo en tiempo real</h2>

            {frame ? (
                <img src={frame} alt="video" width={400} />
            ) : (
                <p>Cargando video...</p>
            )}

            {/* <p><strong>Alerta:</strong> {alerta}</p>
            <p><strong>Ojos:</strong> {estadoOjos}</p>
            <p><strong>Bostezo:</strong> {bostezo ? "Sí" : "No"}</p> */}
        </div>
    );
}
