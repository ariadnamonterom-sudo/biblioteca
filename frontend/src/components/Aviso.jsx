function Aviso({ aviso, onCerrar }) {
  if (!aviso) return null;
 
  const esError = aviso.tipo === "error";
  const clase = esError ? "alert-danger" : "alert-success";
  const icono = esError ? "bi-exclamation-triangle-fill" : "bi-check-circle-fill";
 
  return (
    <div
      className={`alert ${clase} alert-dismissible d-flex align-items-center gap-2`}
      role={esError ? "alert" : "status"}
    >
      <i className={`bi ${icono}`} aria-hidden="true"></i>
      <span>{aviso.texto}</span>
      <button type="button" className="btn-close" aria-label="Cerrar aviso"
        onClick={onCerrar}></button>
    </div>
  );
}
 
export default Aviso;
