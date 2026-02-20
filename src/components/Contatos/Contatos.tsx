import type { JSX } from "react";
import "./Contatos.css"; // Importando CSS para estilos

function Contatos(): JSX.Element {
  return (
    <section className="contatos">
        <div className="contatos-container">
            <h1 className="contatos-titulo">Contate-nos</h1>
            <p className="contatos-descricao">
                Estamos aqui para ajudar! Entre em contato conosco para qualquer dúvida ou suporte.
            </p>
            <form className="contatos-formulario">
                <input type="text" placeholder="Seu nome" className="contatos-input" />
                <input type="email" placeholder="Seu email" className="contatos-input" />
                <textarea placeholder="Sua mensagem" className="contatos-textarea"></textarea>
                <button type="submit" className="contatos-botao">Enviar</button>
            </form>
        </div>
    </section>
      );
};

export default Contatos;