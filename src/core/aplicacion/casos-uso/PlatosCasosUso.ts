import { IPlato } from "../../dominio/IPlato";
import { IPlatoRepositorio } from "../../dominio/repositorio/IPlatosRepositorio";

export class PlatosCasosUso {
  constructor(private platosRepositorio: IPlatoRepositorio) {}

  async obtenerPlatos(limite?: number): Promise<IPlato[]> {
    return await this.platosRepositorio.listarPlatos(limite);
  }

  async obtenerPlatoPorId(idPlato: string): Promise<IPlato | null> {
    const platoObtenido = await this.platosRepositorio.obtenerPlatoPorId(idPlato);
    console.log(platoObtenido);
    return platoObtenido;
  }

  async crearPlato(datosPlato: IPlato): Promise<string> {
    const idNuevoPlato = await this.platosRepositorio.crearPlato(datosPlato);
    return idNuevoPlato;
  }

  async actualizarPlato(idPlato: string, plato: IPlato): Promise<IPlato | null> {
    const platoActualizado = await this.platosRepositorio.actualizarPlato(
      idPlato,
      plato
    );
    return platoActualizado || null;
  }



  
  async eliminarPlato(idPlato: string): Promise<void> {
    await this.platosRepositorio.eliminarPlato(idPlato);
  }
}
