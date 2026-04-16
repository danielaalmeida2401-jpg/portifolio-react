import Projeto from './projeto';
export default function Projetos() {
  const projetos = [
    {
      titulo: "Portifólio",
      descricao: "Desenvolvi um site de portfólio pessoal usando React para exibir meus projetos e habilidades."
    },
    {
      titulo: "Site de Avisos Comunitários",
      descricao: "Criei um site de avisos comunitários.",
    },
    {
      titulo: "Rede Social",
      descricao: "Desenvolvei uma plataforma de rede social."
    },
    {
      titulo: "Blog Pessoal",
      descricao: "Criei um blog pessoal para compartilhar meus pensamentos e experiências."
    }
  ];

  return (
    <div className="areaprojetos">
        <h2>Meus Projetos</h2>

        <div className="projetos">
            {projetos.map((projeto, index) => (
              <Projeto key={index} titulo={projeto.titulo} descricao={projeto.descricao} />
            ))}
        </div>

    </div>
  );
}