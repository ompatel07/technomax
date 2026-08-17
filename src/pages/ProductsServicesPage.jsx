import { useParams } from 'react-router-dom'
import ProductsHero from '../components/products/ProductsHero'
import SolutionsGrid from '../components/products/SolutionsGrid'
import SolutionDetail from '../components/products/SolutionDetail'
import { solutions } from '../data/siteData'
import NotFoundPage from './NotFoundPage'

export default function ProductsServicesPage() {
  const { slug } = useParams()
  const solution = slug ? solutions.find((s) => s.slug === slug) : null

  if (slug && !solution) {
    return <NotFoundPage />
  }

  if (solution) {
    return <SolutionDetail solution={solution} />
  }

  return (
    <>
      <ProductsHero />
      <SolutionsGrid />
    </>
  )
}
