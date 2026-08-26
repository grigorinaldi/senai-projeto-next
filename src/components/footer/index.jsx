import "./footer.css";
import Link from "next/link";

export default function Footer() {
    return (
<footer>
    <div className="rodape">
        <img src="/imagens/tierlogo.png" alt="Logo" width={100} height={100} />
    </div>

    <div className="rodape-links">
        <div className="informacoes-rodape">
            <p>Endereço: Rua Exemplo, 123, Cidade, Estado</p>
            <p>Telefone: (11) 1234-5678</p>
            <p>Email: contato@tieragency.com</p>
        </div>
    </div>
</footer>
    )
}