import { Link, useLocation } from 'react-router-dom'

function Navbar({ carrinho }) {
  const location = useLocation()

  const linkClass = (path) =>
    'px-1 pb-1 border-b-2 transition-colors ' +
    (location.pathname === path
      ? 'border-blue-600 text-blue-600 font-semibold'
      : 'border-transparent text-slate-600 hover:text-blue-600')

  return (
    <header className="bg-white border-b sticky top-0 z-10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-slate-800">
          <span className="bg-blue-600 text-white rounded-md w-8 h-8 flex items-center justify-center">
            🛍️
          </span>
          ShopZone
        </Link>

        <div className="hidden sm:flex gap-6 text-sm">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/shoes" className={linkClass('/shoes')}>Tênis</Link>
          <Link to="/games" className={linkClass('/games')}>Video Games</Link>
          <Link to="/pcs" className={linkClass('/pcs')}>PCs</Link>
        </div>

        <div className="flex items-center gap-4 text-slate-600">
          <span className="text-lg">🔍</span>
          <span className="text-lg">👤</span>
          <span className="relative text-lg">
            🛒
            {carrinho > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {carrinho}
              </span>
            )}
          </span>
        </div>
      </nav>

      {/* menu mobile simples */}
      <div className="sm:hidden flex justify-around border-t text-xs py-2 bg-white">
        <Link to="/" className={linkClass('/')}>Home</Link>
        <Link to="/shoes" className={linkClass('/shoes')}>Tênis</Link>
        <Link to="/games" className={linkClass('/games')}>Games</Link>
        <Link to="/pcs" className={linkClass('/pcs')}>PCs</Link>
      </div>
    </header>
  )
}
export default Navbar;
