import { useEffect } from 'react'

export function useReveal(key: string) {
  useEffect(() => {
    const findRevealNodes = (root: ParentNode) => {
      const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
      if (root instanceof HTMLElement && root.matches('[data-reveal]')) nodes.push(root)
      return nodes
    }

    const reveal = (node: HTMLElement) => {
      node.dataset.revealed = 'true'
    }

    const watchAddedNodes = (handleNode: (node: HTMLElement) => void) => {
      const observer = new MutationObserver((records) => {
        records.forEach((record) => {
          record.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return
            findRevealNodes(node).forEach(handleNode)
          })
        })
      })

      observer.observe(document.body, { childList: true, subtree: true })
      return observer
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      findRevealNodes(document).forEach(reveal)
      const mutationObserver = watchAddedNodes(reveal)
      return () => mutationObserver.disconnect()
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = entry.target as HTMLElement
          reveal(target)
          intersectionObserver.unobserve(target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    const observe = (node: HTMLElement) => {
      if (node.dataset.revealed === 'true') return
      intersectionObserver.observe(node)
    }

    findRevealNodes(document).forEach(observe)
    const mutationObserver = watchAddedNodes(observe)

    return () => {
      intersectionObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [key])
}
