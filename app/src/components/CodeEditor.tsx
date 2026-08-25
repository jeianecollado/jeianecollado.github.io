import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { editor } from '../data/content'
import { Icon } from './Icon'

const KEYWORDS =
  /\b(import|from|export|default|function|const|let|return|await|async|new)\b/g

/**
 * Colours one line of TypeScript. Deliberately naive — it only has to make a
 * static, hand-written snippet look right, not parse real source.
 */
function tokenize(line: string) {
  if (line.trimStart().startsWith('//')) {
    return [{ cls: 'tok-com', text: line }]
  }

  const parts: { cls: string; text: string }[] = []
  // Split on string literals first so keywords inside them stay green.
  const chunks = line.split(/('[^']*')/g)

  for (const chunk of chunks) {
    if (!chunk) continue

    if (chunk.startsWith("'") && chunk.endsWith("'")) {
      parts.push({ cls: 'tok-str', text: chunk })
      continue
    }

    let last = 0
    chunk.replace(KEYWORDS, (match, _g, offset: number) => {
      if (offset > last) parts.push({ cls: '', text: chunk.slice(last, offset) })
      parts.push({ cls: 'tok-key', text: match })
      last = offset + match.length
      return match
    })
    if (last < chunk.length) parts.push({ cls: '', text: chunk.slice(last) })
  }

  return parts
}

export function CodeEditor() {
  const reduced = useReducedMotion()

  return (
    <div className="editor" aria-hidden="true">
      <div className="editor__bar">
        <span className="editor__dot" />
        <span className="editor__path">
          <Icon name="file" size={12} />
          {editor.path}
        </span>
        <span className="editor__live">Live</span>
      </div>

      <div className="editor__tree">
        {editor.tree.map((node) => (
          <div
            key={node.name + node.depth}
            className={`editor__node${node.active ? ' is-active' : ''}`}
            style={{ paddingLeft: 9 + node.depth * 13 }}
          >
            <Icon name={node.kind === 'folder' ? 'folder' : 'file'} size={12} />
            {node.name}
          </div>
        ))}
      </div>

      <div className="editor__code">
        <div className="editor__gutter">
          {editor.code.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        <div className="editor__lines">
          {editor.code.map((line, i) => (
            <motion.div
              className="editor__line"
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduced ? 0.2 : 0.45,
                delay: reduced ? 0 : 1.15 + i * 0.075,
              }}
            >
              {tokenize(line).map((part, j) => (
                <Fragment key={j}>
                  {part.cls ? <span className={part.cls}>{part.text}</span> : part.text}
                </Fragment>
              ))}
              {i === editor.code.length - 1 && <span className="editor__caret" />}
              {line === '' && ' '}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
