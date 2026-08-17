import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { company, solutions } from '../data/siteData'

const pageMeta = {
  '/': {
    title: 'Techno Max Enterprise | Fire & Safety Company in Ahmedabad',
    description: 'Techno Max Enterprise is an Ahmedabad fire safety company providing fire alarm, hydrant, sprinkler, fire pump, extinguisher and gas suppression systems across Gujarat and India.',
  },
  '/about': {
    title: 'About Techno Max Enterprise | Fire Safety Company Ahmedabad',
    description: 'Learn about Techno Max Enterprise, an Ahmedabad-based fire protection company providing engineering, installation, supply and maintenance for commercial and industrial safety systems.',
  },
  '/products': {
    title: 'Fire Protection Products & Services in Ahmedabad | Techno Max Enterprise',
    description: 'Explore fire alarm systems, hydrant systems, sprinklers, fire pumps, hose reels, extinguishers, CO2, foam, FM-200, deluge and kitchen hood suppression solutions.',
  },
}

const SITE_NAME = company.name
const DEFAULT_IMAGE_PATH = '/images/technomax-logo.webp'

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.name = name
    document.head.appendChild(el)
  }
  el.content = content
}

function setProperty(property, content) {
  let el = document.querySelector(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.content = content
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
}

function getOrigin() {
  return import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || window.location.origin
}

function setStructuredData(data) {
  let schema = document.getElementById('technomax-structured-data')
  if (!schema) {
    schema = document.createElement('script')
    schema.id = 'technomax-structured-data'
    schema.type = 'application/ld+json'
    document.head.appendChild(schema)
  }
  schema.textContent = JSON.stringify(data)
}

export default function SEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    const solution = cleanPath.startsWith('/products/')
      ? solutions.find((item) => `/products/${item.slug}` === cleanPath)
      : null
    const knownPath = cleanPath === '/' || cleanPath === '/about' || cleanPath === '/products' || Boolean(solution)
    const meta = solution
      ? {
          title: `${solution.detailTitle} | Techno Max Enterprise`,
          description: `${solution.description.slice(0, 150)}${solution.description.length > 150 ? '…' : ''}`,
        }
      : pageMeta[cleanPath] || (knownPath ? pageMeta['/'] : { title: 'Page Not Found | Techno Max Enterprise', description: 'The page you requested could not be found on the Techno Max Enterprise website.' })
    const origin = getOrigin()
    const canonical = `${origin}${cleanPath}`
    const image = `${origin}${DEFAULT_IMAGE_PATH}`

    document.title = meta.title
    setMeta('description', meta.description)
    setMeta('robots', knownPath ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow')
    setMeta('author', SITE_NAME)
    setProperty('og:type', solution ? 'article' : 'website')
    setProperty('og:title', meta.title)
    setProperty('og:description', meta.description)
    setProperty('og:url', canonical)
    setProperty('og:image', image)
    setProperty('og:site_name', SITE_NAME)
    setProperty('og:locale', 'en_IN')
    // index.html declares the twitter tags with name=, so update them via
    // setMeta — setProperty would append a second, conflicting set.
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', meta.title)
    setMeta('twitter:description', meta.description)
    setMeta('twitter:image', image)
    setCanonical(canonical)

    const graph = [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: SITE_NAME,
        legalName: company.legalName,
        url: origin,
        logo: { '@type': 'ImageObject', url: image },
        email: company.email,
        telephone: company.phonePrimary,
        areaServed: ['Ahmedabad', 'Gujarat', 'India'],
        slogan: company.tagline,
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${origin}/#localbusiness`,
        name: SITE_NAME,
        url: origin,
        image,
        telephone: company.phonePrimary,
        email: company.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: company.office,
          addressLocality: 'Ahmedabad',
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
        },
        areaServed: ['Ahmedabad', 'Gujarat', 'India'],
        parentOrganization: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: SITE_NAME,
        url: origin,
        publisher: { '@id': `${origin}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        name: meta.title,
        description: meta.description,
        url: canonical,
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
        inLanguage: 'en-IN',
      },
    ]

    if (solution) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: solution.detailTitle,
        description: solution.description,
        serviceType: solution.title,
        provider: { '@id': `${origin}/#organization` },
        areaServed: ['Ahmedabad', 'Gujarat', 'India'],
        url: canonical,
        image: `${origin}${solution.image}`,
      })
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products & Services', item: `${origin}/products` },
          { '@type': 'ListItem', position: 3, name: solution.title, item: canonical },
        ],
      })
    } else if (cleanPath === '/about') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: canonical },
        ],
      })
    } else if (cleanPath === '/products') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products & Services', item: canonical },
        ],
      })
    }

    setStructuredData({ '@context': 'https://schema.org', '@graph': graph })
  }, [pathname])

  return null
}
