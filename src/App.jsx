import './style.css'

function App() {
  return (
    <div className='boxcard'>
      <div className='image'>
        <img src="/img/perfilJmills.jpeg"  alt= "avatar-jose"/>
      </div>

      <div className='title'>
        <p>José Mills Monsalve</p>
      </div>

      <div className='subtitle'>
        <p>Desarrollador Front-end</p>
      </div>

      <div className='box-links'>
        <a href="https://josemills.github.io/Lista-Delicias-Bowl/" className="links" datatype="repoweb" target="_blank" rel="noopener noreferrer">Repositorio Web</a>
        <a href="https://www.linkedin.com/in/josemillsdev/" className="links" datatype="linkedin" target="_blank" rel="noopener noreferrer">Linkedin</a>
        <a href="https://josemills.github.io/Lista-Delicias-Bowl/" className="links" datatype="github" target="_blank" rel="noopener noreferrer">Github</a>
        <a href="https://josemills.github.io/Lista-Delicias-Bowl/" className="links" datatype="instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://josemills.github.io/Lista-Delicias-Bowl/" className="links" datatype="gmail" target="_blank" rel="noopener noreferrer">Contactame aquí</a>
      </div>
    </div>
  )
}

export default App