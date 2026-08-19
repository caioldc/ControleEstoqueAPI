import React from "react";
import editarImg from "../assets/editar.png"
import excluirImg from "../assets/excluir.png"
import { BsPencilSquare } from "react-icons/bs";
import { BsFillTrash3Fill } from "react-icons/bs";
import './style.css'

export default function Button({ 
    title, 
    onClick, 
    type, 
    className, 
    tamanho, 
    img 
}) {
    return (
        <button
            type={type}
            className = {
                img 
                    ? 'botao-acao'
                    : className 
                    ? `${className} tamanho button`
                    : 'tamanho button'
            }
            onClick={onClick}
        >
            {img === 'editar' ? (
                <BsPencilSquare 
                    size={30} 
                    className='botao'
                />
            ) : null}

            {img === 'excluir' ? (
                <BsFillTrash3Fill 
                    size={30} 
                    className='botao'
                />
            ) : null}

            {title}                        
        </button>
    )
};