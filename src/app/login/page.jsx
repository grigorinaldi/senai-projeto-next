export default function Login() {
    return (
        <>
            <div className="contact-container">
                <h1>Bem-vindo!</h1>
                <form action="#" method="POST">
                    <div className="form-row">
                        <div className="form-group">
                            <input type="email" id="email" placeholder="Username" required />
                        </div>
                    </div>
                    <br>
                    </br>
                    <br>
                    </br>
                    <br>
                    </br>
                    <br>
                    </br>

                    <div className="form-row">
                        <div className="form-group">
                            <input type="password" id="senha" placeholder="Senha" required />
                        </div>
                    </div>

                    <div className="button-container">
                        <button type="submit">ENVIAR</button>
                    </div>
                </form>
            </div>
        </>
    )
}