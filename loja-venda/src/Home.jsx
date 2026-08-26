import { Link, useNavigate } from 'react-router-dom'
import ProdutoCard from './componentes/ProdutoCard.jsx'
import { produtos } from './componentes/Produtos.jsx'

function Home({ onComprar }) {
  const navigate = useNavigate()

  const featured = [
    produtos.shoes[0],
    produtos.games[0],
    produtos.pcs[0],
    produtos.pcs[1]
  ]

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-tight">
              Compre seus{' '}
              <span className="text-blue-600">
                favoritos
              </span>
            </h1>

            <p className="text-slate-600 mt-4">
              Descubra os melhores produtos entre tênis,
              video games e PCs. Qualidade top, melhores preços.
            </p>

            <button
              onClick={() => navigate('/shoes')}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Comprar Agora
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop"
            alt="Produtos em destaque"
            className="rounded-2xl shadow-lg w-full h-64 object-cover"
          />

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold text-slate-800">
            Produtos em Destaque
          </h2>

          <Link
            to="/shoes"
            className="text-blue-600 text-sm font-medium hover:underline"
          >
            Ver Todos →
          </Link>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">

          {featured.map((p) => (
            <ProdutoCard
              key={p.id}
              produto={p}
              onComprar={onComprar}
            />
          ))}

        </div>

      </section>
    </div>
  )
}

export default Home