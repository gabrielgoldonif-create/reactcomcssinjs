import { useState } from "react";
import styled from "styled-components";

const Card = styled.div`
  width: 280px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Nome = styled.h2`
  margin-bottom: 10px;
  color: #212529;
`;

const Preco = styled.p`
  font-weight: bold;
  margin-bottom: 8px;
  color: #495057;
  font-size: 18px;
`;

const Tipo = styled.p`
  margin-bottom: 15px;
  color: #6c757d;
  font-size: 14px;
`;

const Botao = styled.button`
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s ease;

  background-color: ${({ adicionado }) =>
    adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`;

export default function CardProduto({ nome, preco, tipo }) {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <Card>
      <Nome>{nome}</Nome>
      <Tipo>{tipo}</Tipo>
      <Preco>R$ {preco.toFixed(2)}</Preco>

      <Botao
        adicionado={adicionado}
        onClick={() => setAdicionado(!adicionado)}
      >
        {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
}
