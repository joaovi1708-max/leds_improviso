import './style.css';

export default function Head({titulo, descricao}) {
    return (  
        <section className="Head">
          <div className="contentTitulo">
            <div className="titulo">{titulo}</div>
            <span className="descricao textLight">
              {descricao}
            </span>
          </div>
        </section>
    );
}
