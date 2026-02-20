import { type   JSX } from "react";
import './Servicos.css'; // Importando CSS para estilos

function Servicos(): JSX.Element {
    return (
        <section className="servicos">
            <h2 className="servicos-titulo">Nossos Serviços</h2>
            <div className="servicos-lista">
                <div className="servico-item">
                    <h3 className="servico-titulo">Desenvolvimento Web</h3>
                    <p className="servico-descricao">Criamos sites modernos e responsivos para sua empresa.</p>
                </div>
                <div className="servico-item">
                    <h3 className="servico-titulo">Marketing Digital</h3>
                    <p className="servico-descricao">Ajudamos a promover sua marca online e aumentar suas vendas.</p>
                </div>
                <div className="servico-item">
                    <h3 className="servico-titulo">Consultoria de TI</h3>
                    <p className="servico-descricao">Oferecemos soluções personalizadas para otimizar seus processos de tecnologia.</p>
                </div>
            </div>
        </section>
    );
}
export default Servicos;