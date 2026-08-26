import { useMemo, useState } from 'react'
import ProdutoCard from './componentes/ProdutoCard.jsx'
import { produtos, categoria } from './componentes/Produtos.jsx'

 function CategoryPage({ categoryKey, onBuy }) {

  const [sort, setSort] = useState('featured')

  const info = categoria[categoryKey]

  const products = useMemo(() => {

    const list = [...produtos[categoryKey]]

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    }

    if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    }

    if (sort === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name))
    }

    return list

  }, [categoryKey, sort])

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            {info.title}
          </h1>

          <p className="text-slate-500 mt-1">
            {info.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">

          <label className="text-slate-500">
            Ordenar por:
          </label>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-lg px-3 py-2 bg-white"
          >
            <option value="featured">
              Destaques
            </option>

            <option value="price-asc">
              Menor Preço
            </option>

            <option value="price-desc">
              Maior Preço
            </option>

            <option value="name">
              Nome (A-Z)
            </option>
          </select>

        </div>

      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">

        {products.map((p) => (
          <ProdutoCard
            key={p.id}
            produto={p}
            onComprar={onBuy}
          />
        ))}

      </div>

    </div>
  )
}

export default CategoryPage;