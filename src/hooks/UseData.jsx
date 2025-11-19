import { useState, useEffect } from "react";
import { getServerData } from "../services/DataService";

export default function useServerData() {
  const [data, setData] = useState(getServerData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(getServerData());
    }, 500); // revisa 2 veces por segundo si hay datos nuevos

    return () => clearInterval(interval);
  }, []);

  return data;
}
