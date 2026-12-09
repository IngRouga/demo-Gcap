import { useEffect, useState, type AnchorHTMLAttributes } from 'react'

/** Mini routeur par hash (#/chemin) : fonctionne sur tout hébergement statique, sans configuration serveur. */
const read = () => window.location.hash.replace(/^#/, '') || '/'

export function usePath() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const on = () => setPath(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

export function navigate(to: string) {
  window.location.hash = to
}

export function Link({ to, children, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={`#${to}`} {...rest}>{children}</a>
}
