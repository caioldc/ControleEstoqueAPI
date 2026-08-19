import { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from './../../componentes/Button'
import './style.css'

function Cadastro() {
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [quantidade, setQuantidade] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();

    const modoEdicao = Boolean(id);

    useEffect(() => {
        if (modoEdicao) {
            buscarProduto();
        }
    }, [id]);

    async function buscarProduto() {
        try {
            const resposta = await fetch(
                `http://192.168.0.6:5286/api/Produtos/${id}`
            );

            if (!resposta.ok) {
                throw new Error("Produto não encontrado");
            }

            const produto = await resposta.json();

            setNome(produto.nome);
            setPreco(produto.preco);
            setQuantidade(produto.quantidade);

        } catch (erro) {
            console.error("Erro ao buscar produto:", erro);
            alert("Não foi possível carregar o produto.");
            navigate("/");
        }
    }

    async function salvarProduto(e) {
        e.preventDefault();

        const produto = {
            nome: nome,
            preco: Number(preco),
            quantidade: Number(quantidade),
        };

        console.log("Enviando produto:", produto);

        try {
            let resposta;

            if (modoEdicao) {
                resposta = await fetch(
                    `http://192.168.0.6:5286/api/Produtos/${id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(produto)
                    }
                );
            } else {
                resposta = await fetch(
                    "http://192.168.0.6:5286/api/Produtos",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(produto)
                    }
                );
            }

            console.log("Status da resposta:", resposta.status);

            if (!resposta.ok) {
                const erro = await resposta.text();

                console.error("Erro retornado pela API:", erro);

                throw new Error(
                    modoEdicao
                        ? "Erro ao atualizar produto"
                        : "Erro ao cadastrar produto"
                );
            }

            if (modoEdicao) {
                alert("Produto atualizado com sucesso!");
            } else {
                alert("Produto cadastrado com sucesso!");
            }

            navigate("/");

        } catch (erro) {
            console.error("Erro ao salvar produto:", erro);

            alert(
                modoEdicao
                    ? "Não foi possível atualizar o produto."
                    : "Não foi possível cadastrar o produto."
            );
        }
    }
    return (
        <div className="container-cadastro">
            <h1 style={{ marginTop: '30px' }}>
                Controle de Estoque
            </h1>

            <h2>
                {modoEdicao ? "Editar Produto" : "Cadastro de Produto"}
            </h2>

            <form
                className="formulario-cadastro"
                onSubmit={salvarProduto}
            >

                <label htmlFor="nome">
                    Nome do produto
                </label>

                <input
                    type="text"
                    id="nome"
                    name="nome"
                    placeholder="Digite o nome do produto"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <label htmlFor="preco">
                    Preço
                </label>

                <input
                    type="number"
                    id="preco"
                    name="preco"
                    placeholder="Digite o preço"
                    min="0"
                    step="0.01"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    required
                />

                <label htmlFor="quantidade">
                    Quantidade
                </label>

                <input
                    type="number"
                    id="quantidade"
                    name="quantidade"
                    placeholder="Digite a quantidade"
                    min="0"
                    step="1"
                    value={quantidade}
                    onChange={(e) => setQuantidade(e.target.value)}
                    required
                />
                <div className='container-button'>

                    <Button
                        title={'Lista de Produto'}
                        onClick={() => navigate('/')}
                        type="button"
                    />

                    <Button
                        title={modoEdicao ? "Atualizar" : "Cadastro"}
                        type="submit"

                    />
                </div>

            </form>

        </div>
    );
}

export default Cadastro;