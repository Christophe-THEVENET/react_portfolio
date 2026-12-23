import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Fonctions du navigateur que jsdom ne fournit pas
window.matchMedia = (media) => ({
  media,
  matches: false,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
})
Element.prototype.scrollIntoView = vi.fn()
// Tout est considéré comme visible dès le montage
window.IntersectionObserver = class {
  constructor(rappel) {
    this.rappel = rappel
  }
  observe(target) {
    this.rappel([{ target, isIntersecting: true, intersectionRatio: 1 }], this)
  }
  unobserve() {}
  disconnect() {}
}

afterEach(cleanup)
