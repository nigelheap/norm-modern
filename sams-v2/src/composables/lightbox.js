import { reactive } from 'vue'

// Shared state for the image modal. Every <ZoomImg> on the page is part of
// one gallery, in document order, so the modal can step through them.
export const lightbox = reactive({ open: false, items: [], index: 0 })

export function openLightbox(img) {
  const nodes = [...document.querySelectorAll('button.zoom img')]
  lightbox.items = nodes.map((node) => ({
    src: node.currentSrc || node.src,
    alt: node.alt,
    caption: node.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '',
  }))
  lightbox.index = Math.max(0, nodes.indexOf(img))
  lightbox.open = true
}
