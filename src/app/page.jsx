import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <main className="conteudo-principal">
        <div className="texto-principal">
          <h1>Unlock Your Business Potential With Facebook & Instagram Advertising</h1>
          <p className="apagado">Facebook Premier Level Partner Agency</p>
          <button className="botao">Contato</button>
        </div>
        <div className="imagem-principal">
          <img src="/imagens/foguete.webp" alt="Tier Icon" />
        </div>
      </main>

      <div className="imagens-final">
        <img src="/imagens/facebook.png" alt="Facebook Logo" width={250} height={70} />
        <img src="/imagens/google partiner.png" alt="Google Partners Logo" width={200} height={130} />
        <img src="/imagens/forbes.png" alt="Forbes Logo" width={200} height={200} />
        <img src="/imagens/inc5000.png" alt="Inc 5000 Logo" width={200} height={70} />
        
        <span className="destaque-numero">$100M</span>
        <span className="destaque-numero">15+</span>
      </div>


    </>
  );
}
