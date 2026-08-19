import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Button from './../../componentes/Button'
import './style.css'

function Home() {
  const [produtos, setProdutos] = useState([]);

  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    buscarProdutos();
  }, []);

  async function buscarProdutos() {
    try {
      const resposta = await fetch(
        "http://192.168.0.6:5286/api/Produtos"
      );

      const dados = await resposta.json();

      setProdutos(dados);
    } catch (erro) {
      console.error("Erro ao buscar produtos:", erro);
    }
  }

  async function excluirProdutos(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este produto?"
    );

    if (!confirmar) {
      return;
    }

    try {
      const resposta = await fetch(
        `http://192.168.0.6:5286/api/Produtos/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!resposta.ok) {
        throw new Error("Erro ao excluir produto");
      }

      alert("Produto excluído com sucesso!");

      buscarProdutos();

    } catch (erro) {
      console.error("Erro ao excluir produto:", erro);
      alert("Não foi possível excluir o produto.");
    }
  }


  return (
    <div className="container">
      <h1>Controle de Estoque</h1>

      <h2>Lista de Produtos</h2>

      <table className="tabela-produtos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td>{produto.id}</td>
              <td>{produto.nome}</td>
              <td>R$ {produto.preco}</td>
              <td>{produto.quantidade}</td>
              <td>
                <Button
                  img={'editar'}
                  onClick={() => navigate(`/cadastro/${produto.id}`)}
                />
                <Button
                  img={'excluir'}
                  onClick={() => excluirProdutos(produto.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Button
        title={'Cadastrar Produto'}
        onClick={() => navigate('/cadastro')}
      />
    </div>
  );
}

export default Home;
