import "./header.css";
import Link from "next/link";
export default function Header() {
    return (
                <header className="cabecalho">
                    <div className="logo">
                        <Link href="/">
                            <img src="/imagens/tierlogo.png" alt="Logo" width={100} height={100} />
                        </Link>
                    </div>
                    <nav className="menu">
                        <ul>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="/sobre">Sobre Nós</Link></li>
                            <li><Link href="/equipe">Nossa equipe</Link></li>
                            <li><Link href="/contato">Contato</Link></li>
                            <li><Link href="/login"><button className="botao2">Login</button></Link></li>
                        </ul>
                    </nav>
                </header>
                )
}