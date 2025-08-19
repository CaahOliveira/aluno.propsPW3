import './App.css'
import Pessoa from './components/Pessoa'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <Pessoa 
          foto={'.assets/007.jpg'}
          nome="Cássia Thauane Ferreira de Oliveira"
          idade="29"
          profissao="Autonoma"
          hobby="Ler"
          cor="Preto"
          frase="A vida não ta nem aí pro teu planejamento"
          animal="Cachorro"
          pais="Brasil"
          carro="Dodge Dakota"
          filme="Harry Potter e o Prisioneiro de Azkaban"
          serie="Pretty Little Liars"
          livro="Judas"
          dataNascimento="10/08/1996"
          signo="Leão"
          idioma="Italiano"

        
        
        
        
        
        
        />
        
      </div>
      
    </>
  )
}

export default App
