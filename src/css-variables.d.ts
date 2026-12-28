import 'react'

// Lets a style carry our own CSS variables.
declare module 'react' {
  interface CSSProperties {
    [name: `--${string}`]: string | number
  }
}
