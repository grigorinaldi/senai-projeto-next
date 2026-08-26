import CardProduto from "@/components/cardProduto";
import "./produtos.css"
    export default function Produtos(){

        const listaProdutos = [
            {
                id: 1,
                titulo: "Detergente YPE",
                descricao: "Lavagem eficiente de louças, talheres, panelas e copos.",
                imagem: "detergente.png",
                preco: 4.99
            },
            {
                id: 2,
                titulo: "Sabão em pó OMO",
                descricao: "Deixa um aroma fresco e agradável nas roupas por muito mais tempo.",
                imagem: "sabao.png",
                preco: 14.99
            },
            {
                id: 3,
                titulo: "Desinfetante MINUANO",
                descricao: "Combate microrganismos patogênicos em segundos.",
                imagem: "desinfetante.png",
                preco: 4.99
            },
        ];

        return(
            <>
                <h1>Página de listagem de produtos</h1>

                {/* aqui é onde estão os cards de produtos */}
                <div className="card-container">
                {listaProdutos.map(produto => {
                    return <CardProduto
                            key={produto.id}
                            titulo={produto.titulo}
                            descricao={produto.descricao}
                            imagem={produto.imagem}
                            preco={produto.preco}
                        />
                })}
                </div>
            </>
        )
    }