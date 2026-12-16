export const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
}

export const stagger = (index = 0, base = 0.06) => ({
  ...fadeUp,
  transition: {
    duration: 0.5,
    ease: [0.22, 1, 0.36, 1],
    delay: index * base,
  },
})

export const heroItem = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})
