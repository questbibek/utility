[...new Map([...document.querySelectorAll('[data-id]')].map(el => [
  el.dataset.id?.match(/(\d+@g\.us)/)?.[1],
  el.querySelector('span[title]')?.getAttribute('title') || el.querySelector('span[dir]')?.innerText
])).entries()].filter(([id]) => id).map(([id, name]) => ({id, name}))
