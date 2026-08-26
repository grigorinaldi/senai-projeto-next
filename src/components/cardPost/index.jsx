import "./cardPost.css"
export default function CardPost({
    titulo,
    descricao,
    imagem,
    categoria,
    dataPublicacao
}) {
    return (
        <article className="card-wrapper">

            <img className="card-img" src={"/img-produtos/" + imagem} alt={titulo}/>

            <div className="card-content">
                <span className="categoria">{categoria} </span>
                <h2>{titulo}</h2>
                <p className="descricao">{descricao} </p>
                <p className="data">{dataPublicacao}</p>
            </div>

        </article>
    );
}