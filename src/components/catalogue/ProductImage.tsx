interface Props { image: string; alt: string; className?: string; eager?: boolean }

export function ProductImage({ image, alt, className = '', eager }: Props) {
  const base = `/images/products/${image}`
  return (
    <img
      src={`${base}-900.webp`}
      srcSet={`${base}-400.webp 400w, ${base}-900.webp 900w`}
      sizes="(min-width: 1024px) 300px, 50vw"
      width={900}
      height={900}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      className={`object-contain ${className}`}
    />
  )
}
