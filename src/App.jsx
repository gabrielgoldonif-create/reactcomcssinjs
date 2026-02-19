import styled from "styled-components";
import CardProduto from "./components/CardProduto/CardProduto";

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e9ecef, #dee2e6);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
`;

const Titulo = styled.h1`
  margin-bottom: 40px;
  color: #343a40;
`;

const Grid = styled.div`
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
  justify-content: center;
`;

function App() {
  const produtos = [
    {
      id: 1,
      nome: "Tapete Redondo Clássico",
      preco: 149.9,
      tipo: "Formato: Redondo • 80cm"
    },
    {
      id: 2,
      nome: "Tapete Retangular Minimal",
      preco: 219.9,
      tipo: "Formato: Retangular • 120x80cm"
    },
    {
      id: 3,
      nome: "Tapete Oval Decorativo",
      preco: 179.9,
      tipo: "Formato: Oval • 100cm"
    },
    {
      id: 4,
      nome: "Tapete Boho Artesanal",
      preco: 259.9,
      tipo: "Formato: Retangular • 150x100cm"
    }
  ];

  return (
    <Container>
      <Titulo>Loja de Tapetes</Titulo>

      <Grid>
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            tipo={produto.tipo}
          />
        ))}
      </Grid>
    </Container>
  );
}

export default App;
