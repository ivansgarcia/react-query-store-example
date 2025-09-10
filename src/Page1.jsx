import React, { useEffect } from "react";
import { useStore } from "./store";

export default function Page1() {
  const {
    data,
    setData,
    loading,
    setLoading,
  } = useStore();

  useEffect(() => {
    if (!data && !loading) {
      setLoading(true);
      (async () => {
        try {
          await new Promise((r) => setTimeout(r, 10000));
          setData({ msg: "¡Datos recibidos!" });
        } catch (e) {
          console.log(e);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [data, loading, setLoading, setData]);

  return (
    <div>
      <h1>Página 1</h1>
      {loading && <p>Cargando...</p>}
      {data && <p>{data.msg}</p>}
    </div>
  );
}
