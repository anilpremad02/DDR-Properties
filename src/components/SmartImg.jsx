
export default function SmartImg({ src, fallback, alt = '', ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      onError={(e) => {
        const el = e.currentTarget
        if (fallback && el.dataset.fb !== '1') {
          el.dataset.fb = '1'
          el.src = fallback
        }
      }}
      {...rest}
    />
  )
}
