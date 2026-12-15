import { useEffect } from 'react'
type Props = { title: string; description: string; path: string }
function SEO({ title, description, path }: Props) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, key: 'name'|'property', name: string, value: string) => { let node = document.head.querySelector<HTMLMetaElement>(selector); if (!node) { node = document.createElement('meta'); node.setAttribute(key, name); document.head.appendChild(node) } node.content = value }
    set('meta[name="description"]', 'name', 'description', description); set('meta[property="og:title"]', 'property', 'og:title', title); set('meta[property="og:description"]', 'property', 'og:description', description); set('meta[property="og:type"]', 'property', 'og:type', 'website'); set('meta[property="og:url"]', 'property', 'og:url', `https://hamsatech.ai${path}`); set('meta[property="og:image"]', 'property', 'og:image', 'https://hamsatech.ai/logo.png')
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]'); if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) } canonical.href = `https://hamsatech.ai${path}`
  }, [title, description, path])
  return null
}
export default SEO
