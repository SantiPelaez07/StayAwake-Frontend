import { useEffect, useState } from "react";

export function useVideoFeed() {
    const [frame, setFrame] = useState(null);
    const [alerta, setAlerta] = useState("");
    const [estadoOjos, setEstadoOjos] = useState("");
    const [bostezo, setBostezo] = useState(false);

    useEffect(() => {
        const socket = new WebSocket("ws://127.0.0.1:8000/video");

        socket.onopen = () => {
            console.log("WS conectado ✔");
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                // frame de video en base64
                if (data.frame) {
                    setFrame("data:image/jpeg;base64," + data.frame);
                }

                if (data.alerta) setAlerta(data.alerta);
                if (data.estado_ojos) setEstadoOjos(data.estado_ojos);
                if (data.bostezo !== undefined) setBostezo(data.bostezo);

            } catch (error) {
                console.error("Error WS:", error);
            }
        };

        socket.onerror = (err) => {
            console.error("WS Error:", err);
        };

        return () => {
            socket.close();
        };
    }, []);

    return { frame, alerta, estadoOjos, bostezo };
}




