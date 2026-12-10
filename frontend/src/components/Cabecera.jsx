function Cabecera({ total, pendientes }) {
  return (
    <header className="navbar bg-primary mb-4" data-bs-theme="dark">
      <div className="container">
        <h1 className="navbar-brand mb-0 fs-4">
          <i className="bi bi-check2-square me-2" aria-hidden="true"></i>
          Gestor de tareas
        </h1>
        <span className="navbar-text text-white">
          {pendientes} pendientes de {total}
        </span>
      </div>
    </header>
  );
}
 
export default Cabecera;
