import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { imageUrl } from '../../data/collections'

const SWIPE_PX = 40

interface Props {
  images: string[]
  alt: string
}

/** Main photo with arrows, thumbnails, keyboard (← →) and swipe to see each angle. */
export function ProductGallery({ images, alt }: Props) {
  const [index, setIndex] = useState(0)
  const swipeStart = useRef<number | null>(null)
  const count = images.length
  const many = count > 1

  const go = (i: number) => setIndex(((i % count) + count) % count)
  const prev = () => go(index - 1)
  const next = () => go(index + 1)

  const onKeyDown = (e: KeyboardEvent) => {
    if (!many) return
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') swipeStart.current = e.clientX
  }
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return
    const dx = e.clientX - swipeStart.current
    swipeStart.current = null
    if (!many || Math.abs(dx) < SWIPE_PX) return
    if (dx < 0) next()
    else prev()
  }

  return (
    <div className="gallery" role="region" aria-label={`${alt} photos`} tabIndex={0} onKeyDown={onKeyDown}>
      <div
        className="gallery-main"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        {images.map((src, i) => (
          <img
            key={src + i}
            src={imageUrl(src)}
            alt={`${alt} — view ${i + 1} of ${count}`}
            className={`gallery-image${i === index ? ' active' : ''}`}
            aria-hidden={i !== index}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            decoding="async"
            draggable={false}
          />
        ))}

        {many && (
          <>
            <button type="button" className="gallery-arrow prev" aria-label="Previous photo" onClick={prev}>‹</button>
            <button type="button" className="gallery-arrow next" aria-label="Next photo" onClick={next}>›</button>
            <span className="gallery-counter" aria-live="polite">{index + 1} / {count}</span>
          </>
        )}
      </div>

      {many && (
        <div className="gallery-thumbs">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              className={`gallery-thumb${i === index ? ' active' : ''}`}
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            >
              <img src={imageUrl(src)} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
