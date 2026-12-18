
import { useState, useEffect } from "react";

function Produtos({ busca }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("/produtos.json")
      .then((resposta) => resposta.json())
      .then((dados) => {
        setProdutos(dados);
        setCarregando(false);
      })
      .catch((erro) => {
        console.log("Erro ao carregar produtos:", erro);
        setCarregando(false);
      });
  }, []);

  const produtosFiltrados = produtos.filter((produto) =>
  (produto.nome || "").toLowerCase().includes((busca || "").toLowerCase())
);

  if (carregando) {
    return <p>Carregando produtos...</p>;
  }

  return (
    <div className="colecao-produtos">
      {produtosFiltrados.map((produto) => (
        <article key={produto.id}>
          <h3>{produto.nome}</h3>
          <p>{produto.categoria}</p>
          <p>{produto.descricao}</p>
        </article>
      ))}

      {produtosFiltrados.length === 0 && (
        <p>Nenhum produto encontrado.</p>
      )}
    </div>
  );
}

export default Produtos;
