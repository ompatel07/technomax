/**
 * Technomax Enterprise logo using the supplied official logo artwork.
 * The source image is cropped and made transparent so it sits cleanly
 * on the site's dark background without changing the artwork itself.
 */
export default function Logo({ variant = 'header', className = '' }) {
  const isFooter = variant === 'footer'

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src="/images/technomax-logo.webp"
        alt="Techno Max Enterprise — Your Fire & Safety Advisor"
        className={isFooter ? 'h-20 w-auto max-w-[180px] object-contain' : 'h-14 sm:h-16 w-auto max-w-[90px] object-contain'}
      />
    </div>
  )
}
