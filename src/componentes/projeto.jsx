export default function Projeto({ titulo, descricao, tecnologias }) {
    return (
        <div className="projeto">
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <p>{tecnologias}</p>
        </div>
    );
}   