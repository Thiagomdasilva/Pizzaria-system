import * as backend from "./apiPedidos";
import * as demo from "./demo";

const service = import.meta.env.MODE === "demo" ? demo : backend;
export const { listarPedidos, criarPedido, atualizarPedido, deletarPedido } = service;
