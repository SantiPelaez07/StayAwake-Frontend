let serverData = null; // variable global donde guardamos los datos

async function fetchData() {
  try {
    const res = await fetch("http://localhost:8000/api/datos");
    serverData = await res.json();
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }
}

// Llamada inmediata
fetchData();

// Llamada automática cada 7 segundos
setInterval(fetchData, 7000);

// Exportamos los datos
export function getServerData() {
  return serverData;
}
