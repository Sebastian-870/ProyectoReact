// src/components/AlumnoCard.jsx
const AlumnoCard = ({ nombre, carrera, estado }) => {
  const esMatriculado = estado === 'Matriculado';

  // Sacamos las iniciales del nombre (ej. "Daniel Puccio" -> "DP")
  const iniciales = nombre
    .split(' ')
    .map((palabra) => palabra[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div
        className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden"
        style={{
          borderTop: esMatriculado ? '4px solid #198754' : '4px solid #6c757d',
        }}
      >
        <div className="card-body d-flex flex-column justify-content-between p-4">
          <div>
            {/* Cabecera con avatar, nombre y estado */}
            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div className="d-flex align-items-center gap-3">
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center fw-bold ${
                    esMatriculado
                      ? 'bg-primary-subtle text-primary'
                      : 'bg-secondary-subtle text-secondary'
                  }`}
                  style={{ width: '46px', height: '46px', fontSize: '15px', flexShrink: 0 }}
                >
                  {iniciales}
                </div>
                <div>
                  <h5 className="card-title fw-bold text-dark mb-0 fs-6">{nombre}</h5>
                  <span className="text-muted" style={{ fontSize: '12px' }}>
                    Estudiante
                  </span>
                </div>
              </div>

              <span
                className={`badge rounded-pill px-3 py-2 ${
                  esMatriculado
                    ? 'bg-success-subtle text-success'
                    : 'bg-secondary-subtle text-secondary'
                }`}
              >
                ● {estado}
              </span>
            </div>

            {/* Bloque de carrera */}
            <div className="bg-light rounded-3 px-3 py-2 mb-3">
              <small className="text-muted d-block" style={{ fontSize: '11px' }}>
                CARRERA PROFESIONAL
              </small>
              <span className="fw-semibold text-dark small">{carrera}</span>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="d-flex gap-2 pt-2">
            <button
              type="button"
              className="btn btn-sm btn-light border text-primary fw-semibold w-100 rounded-3 py-2"
            >
              Editar
            </button>
            <button
              type="button"
              className="btn btn-sm btn-light border text-danger fw-semibold w-100 rounded-3 py-2"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumnoCard;