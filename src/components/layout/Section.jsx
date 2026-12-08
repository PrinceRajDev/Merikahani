/**
 * Section — full-width page section with consistent vertical spacing.
 *
 * Props:
 *   as        — rendered HTML element (default: 'section')
 *   id        — anchor id for in-page navigation
 *   bg        — 'ivory' | 'navy' | 'white' | 'transparent'
 *   spacing   — 'default' | 'tight' | 'loose' | 'none'
 *   className — additional classes
 *   children
 */
import { cn } from '@utils'

const bgMap = {
  ivory:       'bg-ivory',
  'ivory-dark': 'bg-ivory-dark',
  navy:        'bg-navy',
  white:       'bg-white',
  transparent: 'bg-transparent',
}

const spacingMap = {
  none:    '',
  tight:   'py-12 md:py-16',
  default: 'py-20 md:py-28 lg:py-32',
  loose:   'py-28 md:py-36 lg:py-44',
}

export function Section({
  as: Tag = 'section',
  id,
  bg = 'ivory',
  spacing = 'default',
  className,
  children,
  ...props
}) {
  return (
    <Tag
      id={id}
      className={cn(
        bgMap[bg] ?? bgMap.ivory,
        spacingMap[spacing] ?? spacingMap.default,
        'relative overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
