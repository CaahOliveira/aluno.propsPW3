function Pessoa({foto, nome, idade, profissao, hobby, cor, frase, animal, pais, carro, filme, serie, livro, dataNascimento, signo, idioma}) {

    return (
        <div>
            <h1>Primeira atividade de PW3 com Props</h1>
            <img src= {foto} alt= {nome} />
            <h2>Nome: {nome}</h2>
            <h2>Idade: {idade}</h2>
            <h2>Profissão: {profissao}</h2>
            <h2>Hobby: {hobby}</h2>
            <h2>Cor favorita: {cor}</h2>
            <h2>Frase favorita: {frase}</h2>
            <h2>Animal favorito: {animal}</h2>
            <h2>País favorito: {pais}</h2>
            <h2>Carro favorito: {carro}</h2>
            <h2>Filme favorito: {filme}</h2>
            <h2>Série favorita: {serie}</h2>
            <h2>Livro favorito: {livro}</h2>
            <h2>Data de nascimento: {dataNascimento}</h2>
            <h2>Signo: {signo}</h2>
            <h2>Idioma favorito: {idioma}</h2>

        </div>
    )
}

export default Pessoa;