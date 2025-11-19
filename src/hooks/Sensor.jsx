import { useEffect, useState } from "react";

export function useSensor() {
    const [data, setData] = useState({
        bpm: 0,
        temperatura: 0,
        movimiento: 0,
        fecha_registro: "",
        id: 0,
        spo2: 0,
        alerta: ""
    });

    useEffect(() => {
        const fetchSensor = async () => {
            try {
                const resp = await fetch("http://127.0.0.1:8000/sensores/");
                const json = await resp.json();
                console.log("Datos del sensor:", json);

                
                if (!Array.isArray(json) || json.length === 0) {
                    console.warn("No hay datos de sensores todavía.");
                    return;
                }

                
                const last = json[json.length - 1];

                setData({
                    bpm: last.bpm,
                    temperatura: last.temperatura,
                    movimiento: last.movimiento,
                    fecha_registro: last.fecha_registro,
                    id: last.id,
                    spo2: last.spo2,
                    alerta: last.alerta
                });

            } catch (err) {
                console.error("Error:", err);
            }
        };

        fetchSensor();
        const interval = setInterval(fetchSensor, 5000);

        return () => clearInterval(interval);
    }, []);

    return data;
}
