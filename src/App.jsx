import "./App.css"
import Experience from "./components/Experience"

function App() {

  return (
    <div className='main'>
      <h1>AI Avatar Chatbot</h1>
      <div className='chatbot'>
        <section className='avatar'>
          <Experience/>
        </section>
        <section className='chat'>
          <p>Aqui va el chat</p>
        </section>
      </div>
    </div>
  )
}

export default App
