function PanelApiKey({ apiKey, onCambiar, onGuardar }) {
  function manejarSubmit(evento) {
    evento.preventDefault();
    onGuardar();
  }
 
  return (
    <section className="card shadow-sm mb-4" aria-labelledby="titulo-clave">
      <div className="card-body">
        <h2 id="titulo-clave" className="h5 card-title">
          Acceso a operaciones protegidas
        </h2>
        <form onSubmit={manejarSubmit}>
          <label htmlFor="api-key" className="form-label">API key</label>
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-key" aria-hidden="true"></i>
            </span>
            <input id="api-key" type="password" className="form-control"
              value={apiKey} autoComplete="off"
              onChange={(e) => onCambiar(e.target.value)} />
            <button type="submit" className="btn btn-outline-primary">
              Guardar
            </button>
          </div>
          <div className="form-text">
            Se conserva solo mientras esta pestaña esté abierta.
          </div>
        </form>
      </div>
    </section>
  );
}
 
export default PanelApiKey;
