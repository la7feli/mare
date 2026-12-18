
function Header({ busca, setBusca }) {
  return (
    <header className="header" id="inicio">
      <div className="logo">
        MARÉ
      </div>

      <div className="barra-pesquisa">
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
      </div>

      <nav className="menu">
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#colecao">Coleção</a>
        <a href="#galeria">Galeria</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}

export default Header;
