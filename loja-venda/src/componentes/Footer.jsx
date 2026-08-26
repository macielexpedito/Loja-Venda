const ITEMS = [
  { icon: '🚚', title: 'Frete Grátis', desc: 'Em compras acima de R$300' },
  { icon: '🛡️', title: 'Pagamento Seguro', desc: 'Checkout 100% protegido' },
  { icon: '🎧', title: 'Suporte 24/7', desc: 'Estamos aqui para ajudar' },
  { icon: '🔄', title: 'Troca Fácil', desc: '30 dias para devolução' },
]

function Footer() {
  return (
    <footer className="border-t bg-white mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 px-6 py-10 text-sm">
        {ITEMS.map((it) => (
          <div key={it.title} className="flex items-start gap-3">
            <span className="text-2xl">{it.icon}</span>
            <div>
              <p className="font-semibold text-slate-800">{it.title}</p>
              <p className="text-slate-500">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-slate-400 pb-6">
        © 2026 ShopZone — Atividade de Tailwind (Rotas, Componentes e States)
      </p>
    </footer>
  )
}

export default Footer