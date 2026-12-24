// Dados fictícios. Recarregar a página restaura os pedidos desta sessão.
let pedidos = [
  {id:1, cliente:"Marina Lopes", pizza:"Margherita", quantidade:2},
  {id:2, cliente:"Rafael Dias", pizza:"Calabresa", quantidade:1},
  {id:3, cliente:"Ana Lima", pizza:"Quatro queijos", quantidade:2}
];
let nextId = 4;
export async function listarPedidos() { return [...pedidos]; }
export async function criarPedido(data) { pedidos.unshift({...data,id:nextId++}); }
export async function atualizarPedido(id, data) {
  pedidos = pedidos.map(p => p.id === id ? {...p,...data,quantidade:Number(data.quantidade)} : p);
}
export async function deletarPedido(id) { pedidos = pedidos.filter(p => p.id !== id); }
