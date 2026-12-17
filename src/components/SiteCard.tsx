import { useEffect, useRef } from 'react'
import type { Site } from '../data/types'
import styles from './SiteCard.module.css'

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url // sites.json is validated, so this is only a safety net
  }
}

interface Props {
  site: Site
  // Called when the dialog has closed, whichever way it was closed (button, Esc, backdrop).
  onClose: () => void
}

export default function SiteCard({ site, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    // React StrictMode runs effects twice in development, so this can run on an open dialog.
    // Measured: showModal() on an already-modal dialog is a harmless no-op, not an error, so
    // the check is just defensive. There is no cleanup: when React removes the element,
    // the browser takes it out of the top layer by itself.
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={styles.card}
      aria-labelledby="site-card-title"
      // Esc, the close button and a backdrop click all end in the dialog's own "close" event,
      // so there is exactly one place that leaves the route.
      onClose={onClose}
      onClick={(event) => {
        // A click on the dim backdrop lands on the <dialog> itself; clicks inside land on the body.
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <div className={styles.body}>
        <button type="button" className={styles.close} aria-label="Close" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
        <h2 className={styles.title} id="site-card-title">
          {site.name}
        </h2>
        <p className={styles.description}>{site.shortDescription}</p>
        <a className={styles.visit} href={site.url} target="_blank" rel="noopener noreferrer">
          Visit {hostOf(site.url)} <span aria-hidden="true">↗</span>
          <span className={styles.srOnly}> (opens in a new tab)</span>
        </a>
      </div>
    </dialog>
  )
}
