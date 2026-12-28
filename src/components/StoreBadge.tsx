import type { APP_STORES } from '../content/site'

interface StoreBadgeProps {
  readonly icon: string
  readonly store: (typeof APP_STORES)[keyof typeof APP_STORES]
}

export function StoreBadge({ icon, store }: StoreBadgeProps) {
  const content = (
    <>
      <img src={icon} alt="" className="store-icon" width="26" height="26" />
      <span>
        <span className="store-prompt">{store.prompt}</span>
        <span className="store-name">{store.name}</span>
      </span>
    </>
  )

  return store.url
    ? <a href={store.url} className="store-badge" target="_blank" rel="noopener">{content}</a>
    : <div className="store-badge">{content}</div>
}
