import { useCallback, useEffect, useState } from "react";

import TareaItem from "./components/TareaItem";
import { obtenerTareas, crearTarea, modificarTarea, eliminarTarea }
  from "./services/tareasApi";
import TareaForm from "./components/TareaForm";
import Cabecera from "./components/Cabecera";
import PanelApiKey from "./components/PanelApiKey";
import Aviso from "./components/Aviso";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");

  const cargarTareas = useCallback(async () => {
    try {
      setErrorCarga("");
      setTareas(await obtenerTareas());
    } catch (err) {
      setErrorCarga(err.message);
    }
  }, []);

  useEffect(() => {
    cargarTareas().finally(() => setCargando(false));
  }, [cargarTareas]);

  function reintentar() {
    setCargando(true);
    cargarTareas().finally(() => setCargando(false));
  }
  const [aviso, setAviso] = useState(null);   // { tipo: "ok" | "error", texto }

  function mostrarAviso(tipo, texto) {
    setAviso({ tipo, texto });
  }

  async function manejarCrear(datos) {
    try {
      const nueva = await crearTarea(datos);
      setTareas((actuales) => [...actuales, nueva]);   // copia nueva, sin push
      mostrarAviso("ok", "Tarea creada");
      return true;                                      // el formulario se vacía
    } catch (err) {
      mostrarAviso("error", err.message);
      return false;                                     // conserva lo escrito
    }
  }

  async function manejarCambiarEstado(tarea) {
    const cambios = { completada: !tarea.completada };
    try {
      const actualizada = await modificarTarea(tarea.id, cambios);
      setTareas((actuales) =>
        actuales.map((t) =>
          // copia nueva; si la API no devuelve la tarea, aplicamos el cambio local
          t.id === tarea.id ? { ...t, ...cambios, ...actualizada } : t
        )
      );
      mostrarAviso("ok", "Tarea actualizada");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  async function manejarEliminar(id) {
    if (!window.confirm("¿Eliminar esta tarea?")) return;
    try {
      await eliminarTarea(id);
      setTareas((actuales) => actuales.filter((t) => t.id !== id));
      mostrarAviso("ok", "Tarea eliminada");
    } catch (err) {
      mostrarAviso("error", err.message);
    }
  }

  const [apiKey, setApiKey] = useState(
    () => sessionStorage.getItem("apiKey") ?? ""
  );

  function guardarApiKey() {
    sessionStorage.setItem("apiKey", apiKey);
    mostrarAviso("ok", "Clave guardada durante la sesión");
  }

  const pendientes = tareas.filter((t) => !t.completada).length;

  return (
    <>
      <Cabecera total={tareas.length} pendientes={pendientes} />

      <main className="container pb-5">
        <Aviso aviso={aviso} onCerrar={() => setAviso(null)} />

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <PanelApiKey apiKey={apiKey} onCambiar={setApiKey} onGuardar={guardarApiKey} />
            <TareaForm onCrear={manejarCrear} />
          </div>

          <section className="col-12 col-lg-8" aria-labelledby="titulo-lista">
            <h2 id="titulo-lista" className="h4 mb-3">
              Tareas <span className="badge text-bg-secondary">{tareas.length}</span>
            </h2>

            {cargando && (
              <div className="d-flex align-items-center gap-2 text-body-secondary" role="status">
                <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
                Cargando tareas…
              </div>
            )}

            {!cargando && errorCarga && (
              <div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2"
                role="alert">
                <span>
                  <i className="bi bi-wifi-off me-2" aria-hidden="true"></i>
                  {errorCarga}
                </span>
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={reintentar}>
                  Reintentar
                </button>
              </div>
            )}

            {!cargando && !errorCarga && tareas.length === 0 && (
              <div className="text-center text-body-secondary bg-body border rounded-3 p-5">
                <i className="bi bi-clipboard-check fs-1 d-block mb-2" aria-hidden="true"></i>
                <p className="mb-0">No hay tareas. Crea la primera con el formulario.</p>
              </div>
            )}

            {!cargando && !errorCarga && tareas.length > 0 && (
              <div className="row row-cols-1 row-cols-md-2 g-3">
                {tareas.map((tarea) => (
                  <div className="col" key={tarea.id}>
                    <TareaItem
                      tarea={tarea}
                      onCambiarEstado={manejarCambiarEstado}
                      onEliminar={manejarEliminar}
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
