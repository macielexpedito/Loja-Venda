import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Mensagens from './componentes/Mensagens.jsx'
import Footer from './componentes/Footer.jsx'
import Navbar from './componentes/Navbar.jsx'

import Home from './Home.jsx'
import CategoryPage from './CategoryPage.jsx'

function App() {

  const [carrinho, setCarrinho] = useState(0)
  const [mensagens, setMensagens] = useState(null)

  function handleBuy(produto) {

    setCarrinho((c) => c + 1)

    setMensagens(
      `${produto.name} adicionado ao carrinho!`
    )

    setTimeout(() => {
      setMensagens(null)
    }, 2000)
  }

  return (
    <>
      <Navbar carrinho={carrinho} />

      <Routes>

        <Route
          path="/"
          element={<Home onComprar={handleBuy} />}
        />

        <Route
          path="/shoes"
          element={
            <CategoryPage
              categoryKey="shoes"
              onBuy={handleBuy}
            />
          }
        />

        <Route
          path="/games"
          element={
            <CategoryPage
              categoryKey="games"
              onBuy={handleBuy}
            />
          }
        />

        <Route
          path="/pcs"
          element={
            <CategoryPage
              categoryKey="pcs"
              onBuy={handleBuy}
            />
          }
        />

      </Routes>

      <Footer />

      <Mensagens message={mensagens} />
    </>
  )
}

export default App;