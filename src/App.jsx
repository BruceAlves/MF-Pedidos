import { useEffect, useState } from 'react';

function App() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:7141/pedidos')
      .then(res => res.json())
      .then(data => setPedidos(data))
      .catch(err => console.error("Erro ao buscar pedidos:", err));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Lista de Pedidos</h1>
      <ul>
        {pedidos.map(pedido => (
          <li key={pedido.id} style={{ marginBottom: '1rem' }}>
            <strong>Pedido #{pedido.id}</strong><br />
            Usuário: {pedido.usuarioId}<br />
            Itens: {(pedido.itens ?? []).join(', ')}<br />
            Total: R$ {pedido.total?.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
