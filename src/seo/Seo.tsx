import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { headTags } from './head'

/** Keeps the page title and search details right when a visitor moves between pages. */
export function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const next = new DOMParser().parseFromString(headTags(pathname), 'text/html')
    document.title = next.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    document.head.append(...next.head.querySelectorAll('[data-seo]'))
  }, [pathname])
  return null
}
