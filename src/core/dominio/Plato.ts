import { IPlato } from "./IPlato";

export class Plato implements IPlato {
  nombrePlato: string;
  ingredienteAdicional?: string | null;

  constructor(datosPlato: IPlato) {
    this.nombrePlato = datosPlato.nombrePlato;
    this.ingredienteAdicional = datosPlato.ingredienteAdicional ?? null;
  }
}
