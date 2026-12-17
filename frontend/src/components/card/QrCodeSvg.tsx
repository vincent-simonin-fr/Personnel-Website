import { SVGProps } from 'react'

interface QrCodeSvgProps extends SVGProps<SVGSVGElement> {
  size?: number
}

// QR code of https://vincentsimonin.fr/card (version 3, level Q: still reads with ~25%
// of it damaged or covered, e.g. printed small or on a sticker). Locale-less URL: the
// proxy opens the card in the visitor's language. Generated once, no runtime dependency:
//   pip install segno
//   python -c "import segno; segno.make('https://vincentsimonin.fr/card', error='q',
//     boost_error=False).save('qr.svg', border=0, xmldecl=False, omitsize=True)"
// Then copy the path's d attribute below. Dark modules on a light background only: many
// scanners can't read an inverted code, so it never follows the dark theme.
const QrCodeSvg = ({ size = 176, ...props }: QrCodeSvgProps) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 29 29'
    shapeRendering='crispEdges'
    xmlns='http://www.w3.org/2000/svg'
    {...props}>
    <path
      stroke='#000'
      d='M0 0.5h7m4 0h2m1 0h5m3 0h7m-29 1h1m5 0h1m2 0h1m2 0h3m2 0h1m1 0h1m2 0h1m5 0h1m-29 1h1m1 0h3m1 0h1m1 0h2m3 0h1m2 0h2m1 0h1m2 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m6 0h1m1 0h1m2 0h1m3 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h4m1 0h1m3 0h1m1 0h3m1 0h1m-29 1h1m5 0h1m1 0h2m1 0h6m1 0h2m2 0h1m5 0h1m-29 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-20 1h3m1 0h1m1 0h1m1 0h2m-18 1h1m2 0h1m1 0h1m1 0h1m1 0h3m1 0h1m2 0h1m2 0h2m1 0h2m1 0h1m-26 1h1m1 0h2m3 0h4m1 0h3m6 0h1m1 0h1m2 0h2m-29 1h3m1 0h1m1 0h3m2 0h1m1 0h1m1 0h2m3 0h2m1 0h3m2 0h1m-29 1h1m1 0h2m1 0h1m1 0h4m1 0h1m1 0h8m2 0h2m1 0h2m-26 1h1m1 0h3m2 0h4m3 0h1m2 0h1m2 0h1m1 0h1m2 0h1m-28 1h3m3 0h7m1 0h2m1 0h1m3 0h1m1 0h1m1 0h1m1 0h1m-26 1h2m1 0h3m3 0h1m2 0h2m7 0h1m3 0h1m-29 1h4m4 0h1m3 0h6m1 0h3m1 0h1m1 0h1m2 0h1m-29 1h3m1 0h3m1 0h2m1 0h3m1 0h1m1 0h1m1 0h3m6 0h1m-29 1h2m1 0h2m2 0h1m4 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h3m3 0h1m-27 1h1m2 0h3m1 0h1m1 0h1m1 0h2m1 0h3m6 0h2m1 0h1m-27 1h3m3 0h1m5 0h1m2 0h3m3 0h3m1 0h1m-28 1h3m2 0h8m1 0h4m1 0h7m1 0h2m-21 1h3m2 0h1m1 0h2m1 0h1m1 0h1m3 0h1m1 0h1m1 0h1m-29 1h7m2 0h1m1 0h1m1 0h1m1 0h6m1 0h1m1 0h1m3 0h1m-29 1h1m5 0h1m2 0h3m1 0h3m1 0h1m1 0h2m3 0h2m-26 1h1m1 0h3m1 0h1m1 0h2m4 0h1m3 0h7m-25 1h1m1 0h3m1 0h1m2 0h1m4 0h1m2 0h2m4 0h1m3 0h1m-28 1h1m1 0h3m1 0h1m3 0h1m3 0h3m1 0h4m4 0h3m-29 1h1m5 0h1m1 0h1m3 0h6m1 0h2m1 0h2m1 0h1m1 0h2m-29 1h7m2 0h1m3 0h1m2 0h2m2 0h1m1 0h1m1 0h2m1 0h1'
    />
  </svg>
)

export default QrCodeSvg
