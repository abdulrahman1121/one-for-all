import { useLocation, useNavigate, useParams } from 'react-router'
import { findSite } from '../data/findSite'
import { siteData } from '../data/sites'
import { closeTarget } from '../routing/closeTarget'
import SiteCard from './SiteCard'

// The element for /s/:id. It lives inside the home page's <Outlet />, so the page behind
// the card stays mounted (scroll position and all) while the card opens and closes.
export default function SiteCardRoute() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const site = findSite(siteData, id)
  // HomePage already shows the 404 page for an unknown id; this only keeps the types honest.
  if (!site) return null

  function close() {
    if (closeTarget(location.key) === 'back') navigate(-1)
    else navigate('/', { replace: true })
  }

  return <SiteCard key={site.id} site={site} onClose={close} />
}
