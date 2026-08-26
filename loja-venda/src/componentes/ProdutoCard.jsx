import { formatBRL } from './Produtos.jsx'

function ProdutoCard({ produto, onComprar }) {

  return (
    <div className="bg-white rounded-xl border p-4 flex flex-col">

      <img
        src={produto.img}
        alt={produto.name}
        className="w-full h-40 object-cover rounded-lg mb-3 bg-slate-100"
      />

      <h3 className="font-semibold text-slate-800">
        {produto.name}
      </h3>

      <p className="text-slate-500 text-sm flex-1 mt-1">
        {produto.desc}
      </p>

      <p className="text-blue-600 font-bold mt-2">
        {formatBRL(produto.price)}
      </p>

      <button
        onClick={() => onComprar(produto)}
        className="mt-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg transition-colors"
      >
        🛒 Comprar
      </button>

    </div>
  )
}

export default ProdutoCard