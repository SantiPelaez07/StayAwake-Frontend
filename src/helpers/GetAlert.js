export function getAlert(data) {
  if (data.bpm < 55)
    return {
      alerta: "⚠️ Ritmo cardíaco bajo (posible somnolencia)",
      clase: "warning",
    };

  if (data.bpm > 120)
    return {
      alerta: "⚠️ Ritmo cardíaco elevado (estrés o alarma física)",
      clase: "danger",
    };

  if (data.spo2 < 92)
    return {
      alerta: "⚠️ Nivel bajo de oxígeno",
      clase: "cyan",
    };

  if (data.temperatura < 35.5)
    return {
      alerta: "⚠️ Temperatura corporal baja (relajación o somnolencia)",
      clase: "blue",
    };

  if (data.movimiento < 0.15)
    return {
      alerta: "⚠️ Falta de movimiento detectada",
      clase: "red",
    };

  return {
    alerta: "Todo normal",
    clase: "success",
  };
}
