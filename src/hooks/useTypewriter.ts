import { useEffect, useState } from 'react'

interface Options {
  typeSpeed?: number
  deleteSpeed?: number
  holdTime?: number
  enabled?: boolean
}

/**
 * Cycles through `words`, typing and deleting one character at a time.
 * When `enabled` is false the first word is shown in full and nothing animates.
 */
export function useTypewriter(words: string[], options: Options = {}): string {
  const { typeSpeed = 62, deleteSpeed = 32, holdTime = 1800, enabled = true } = options

  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!enabled || words.length === 0) return

    const word = words[index % words.length]

    if (!deleting && text === word) {
      const hold = window.setTimeout(() => setDeleting(true), holdTime)
      return () => window.clearTimeout(hold)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
      return
    }

    const step = window.setTimeout(
      () => {
        setText((current) =>
          deleting ? word.slice(0, current.length - 1) : word.slice(0, current.length + 1),
        )
      },
      deleting ? deleteSpeed : typeSpeed,
    )

    return () => window.clearTimeout(step)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, holdTime, enabled])

  if (!enabled) return words[0] ?? ''
  return text
}
