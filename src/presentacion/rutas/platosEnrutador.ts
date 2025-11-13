import { FastifyInstance } from "fastify";
import { PlatosControlador } from "../controladores/PlatosControlador";
import { IPlatoRepositorio } from "../../core/dominio/repositorio/IPlatosRepositorio";
import { PlatosCasosUso } from "../../core/aplicacion/casos-uso/PlatosCasosUso";
import { PlatoRepositorio } from "../../core/infraestructura/postgres/PlatoRepository";

function platosEnrutador(
  app: FastifyInstance,
  platosController: PlatosControlador
) {
  app.get("/platos", platosController.obtenerPlatos);
  app.get("/platos/:idPlato", platosController.obtenerPlatoPorId);
  app.post("/platos", platosController.crearPlato);
  app.put("/platos/:idPlato", platosController.actualizarPlato);
  app.delete("/platos/:idPlato", platosController.eliminarPlato);
}

export async function construirPlatosEnrutador(app: FastifyInstance) {
  const platosRepositorio: IPlatoRepositorio = new PlatoRepositorio();
  const platosCasosUso = new PlatosCasosUso(platosRepositorio);
  const platosController = new PlatosControlador(platosCasosUso);

  platosEnrutador(app, platosController);
}
