import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div>
        <i className="bi bi-building-x text-6xl text-[#096CBB]" />
        <h1 className="mt-3 text-3xl font-bold">Page not found</h1>
        <p className="mx-auto mt-2 max-w-md text-[#555]">Ye project ya page exist nahi karta. Home page par wapas jaake projects dekho.</p>
        <Link to="/" className="mt-5 inline-block rounded-full bg-[#096CBB] px-6 py-2.5 font-medium text-white transition hover:bg-[#7579a]">Go Home</Link>
      </div>
    </section>
  )
}
