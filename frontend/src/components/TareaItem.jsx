function TareaItem({ tarea, onCambiarEstado, onEliminar }) {
  const completada = tarea.completada;
 
  return (
    <article className={`card h-100 shadow-sm ${completada ? "tarea-completada" : ""}`}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
         <h3 className={`h5 card-title mb-0 text-break ${
          tarea.completada ? "text-decoration-line-through text-body-secondary" : ""
          }`}>
          {tarea.titulo}
          </h3>
          <span className={`badge ${completada ? "text-bg-success" : "text-bg-warning"}`}>
            {completada ? "Completada" : "Pendiente"}
          </span>
        </div>
 
        {tarea.descripcion && (
          <p className="card-text small text-body-secondary">{tarea.descripcion}</p>
        )}
 
        <div className="mt-auto d-flex flex-wrap gap-2">
          <button type="button"
            className={`btn btn-sm ${completada ? "btn-outline-secondary" : "btn-success"}`}
            onClick={() => onCambiarEstado(tarea)}>
            <i className={`bi ${completada ? "bi-arrow-counterclockwise" : "bi-check-lg"} me-1`}
              aria-hidden="true"></i>
            {completada ? "Reabrir" : "Completar"}
          </button>
          <button type="button" className="btn btn-sm btn-outline-danger"
            aria-label={`Eliminar la tarea «${tarea.titulo}»`}
            onClick={() => onEliminar(tarea.id)}>
            <i className="bi bi-trash me-1" aria-hidden="true"></i>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
 
export default TareaItem;
