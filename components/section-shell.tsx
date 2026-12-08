import type { ReactNode } from 'react'
import Reveal from './reveal'
import { MONO_LABEL, RULE_STYLE } from '@/lib/styles'

export { MONO_LABEL as SECTION_LABEL_STYLE, RULE_STYLE }

export default function SectionShell({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="px-6 md:px-12 lg:px-20 py-20"
      aria-labelledby={`${id}-label`}
    >
      <div className="max-w-5xl mx-auto w-full">
        <hr style={RULE_STYLE} />
        <div className="flex flex-col md:flex-row md:gap-16 lg:gap-24">
          <div className="mb-8 md:mb-0 md:w-28 shrink-0">
            <h2 id={`${id}-label`} style={{ ...MONO_LABEL, paddingTop: '2px' }}>
              {label}
            </h2>
          </div>
          <Reveal className="flex-1 min-w-0">{children}</Reveal>
        </div>
      </div>
    </section>
  )
}
