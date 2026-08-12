export default function Contato() {
    return (
        <>
            <div className="contact-container">
                <h1>Como posso ajudar?</h1>
                <p className="subtitle">
                    Você tem alguma pergunta ou está interessado em trabalhar com minha equipe e comigo?<br />
                    É só preencher os campos do formulário abaixo.
                </p>

                <form action="#" method="POST">
                    <div className="form-row">
                        <div className="form-group">
                            <select id="assunto" defaultValue="" required>
                                <option value="" disabled hidden>Quero falar sobre...</option>
                                <option value="parceria">Trabalhar juntos / Parceria</option>
                                <option value="duvida">Dúvidas gerais</option>
                                <option value="suporte">Suporte técnico</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <input type="email" id="email" placeholder="E-mail profissional" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <input type="text" id="nome" placeholder="Nome" required />
                        </div>
                        <div className="form-group">
                            <input type="text" id="sobrenome" placeholder="Sobrenome" required />
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <textarea id="mensagem" placeholder="Mensagem (sucinta e educada, por favor)" rows="4" required />
                    </div>

                    <div className="button-container">
                        <button type="submit">ENVIAR</button>
                    </div>
                </form>
            </div>
        </>
    );
}
