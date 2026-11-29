'use client'

import { lazy } from 'react'
import { useTheme } from 'next-themes'
import { useMediaQuery } from 'usehooks-ts'
import OnScreen from 'components/ui/animations/OnScreen'

// Heavy canvas/WebGL animation: loaded when OnScreen mounts it.
const Threads = lazy(() => import('components/ui/animations/Threads'))

// The threads' color follows the theme: read here, not in the page (a server component).
// OnScreen mounts after hydration, so reading the theme causes no mismatch.
// Light theme: slate-400 (#94a3b8, the light grey scale), not black, which drew hard dark
// strokes on the pale background.
const LIGHT_THREADS: [number, number, number] = [0.58, 0.64, 0.72]

const HeroThreads = () => {
  const { resolvedTheme } = useTheme()
  // false on the first render (= server HTML), then the real value: no hydration mismatch.
  const isPhone = useMediaQuery('(max-width: 639px)', { initializeWithValue: false })

  // Phones: the shader sizes its waves to the canvas width and its strokes to the canvas'
  // longest side, so a 390px canvas crams the desktop wave and draws ~3x thicker strokes.
  // A canvas twice the box's width (clipped by the box) keeps the desktop's thin strokes and
  // wide curves. Shifted -30%: the most that still always shows a stretch of single merged
  // thread (~20 to 90px, the wave moves) before the fan. A slightly stronger amplitude
  // gives back some of the height the wider canvas loses.
  return (
    <OnScreen className='h-full w-full max-sm:ml-[-30%] max-sm:w-[200%]'>
      <Threads
        color={resolvedTheme === 'dark' ? [1, 1, 1] : LIGHT_THREADS}
        amplitude={isPhone ? 1.3 : 1}
        distance={0}
        enableMouseInteraction={false}
      />
    </OnScreen>
  )
}

export default HeroThreads
