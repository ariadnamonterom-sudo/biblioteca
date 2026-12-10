import { useState } from "react";
 
function TareaForm({ onCrear }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [intentado, setIntentado] = useState(false);
 
  const tituloValido = titulo.trim().length >= 3;
  const mostrarError = intentado && !tituloValido;
 
  async function manejarSubmit(evento) {
    evento.preventDefault();
    setIntentado(true);
    if (!tituloValido) return;
 
    setEnviando(true);
    const creada = await onCrear({ titulo: titulo.trim(), descripcion });
    setEnviando(false);
    if (creada) {
      setTitulo("");
      setDescripcion("");
      setIntentado(false);
    }
  }
 
  return (
    <section className="card shadow-sm" aria-labelledby="titulo-form">
      <div className="card-body">
        <h2 id="titulo-form" className="h5 card-title">Nueva tarea</h2>
        <form onSubmit={manejarSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="titulo" className="form-label">Título</label>
            <input id="titulo"
              className={`form-control ${mostrarError ? "is-invalid" : ""}`}
              value={titulo} aria-invalid={mostrarError}
              aria-describedby="titulo-error"
              onChange={(e) => setTitulo(e.target.value)} />
            <div id="titulo-error" className="invalid-feedback">
              Escribe al menos 3 caracteres.
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">
              Descripción <span className="text-body-secondary">(opcional)</span>
            </label>
            <textarea id="descripcion" className="form-control" rows="3"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary w-100"
            disabled={enviando}>
            {enviando ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"></span>
                Creando…
              </>
            ) : (
              <>
                <i className="bi bi-plus-lg me-1" aria-hidden="true"></i>
                Crear tarea
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
 
export default TareaForm;
