
const variants = {
  blue: 'bg-[#096CBB] text-white',
  black: 'bg-black text-white',
  white: 'bg-white text-[#096CBB]',
}

export default function PillButton({ as: Tag = 'button', variant = 'blue', children, className = '', ...props }) {
  const extra = Tag === 'button' ? { type: 'button' } : {}
  return (
    <Tag
      {...extra}
      {...props}
      className={`group inline-flex cursor-pointer items-center rounded-full py-1 pl-6 pr-1.5 text-[15px] font-medium leading-6 no-underline shadow-[0_5px_10px_rgba(0,0,0,.2)] transition duration-300 hover:-translate-y-[3px] hover:shadow-[0_8px_15px_rgba(0,0,0,.3)] active:scale-95 ${variants[variant]} ${className}`}
    >
      <span className="mr-[.7em]">{children}</span>
      <span className={`grid h-[30px] w-[30px] place-items-center rounded-full transition duration-300 ${variant === 'white' ? 'bg-[#096CBB]/15 group-hover:bg-[#096CBB]/30' : 'bg-white/20 group-hover:bg-white/50'}`}>
        <i className="bi bi-arrow-up-right transition-transform duration-[400ms] group-hover:rotate-45" />
      </span>
    </Tag>
  )
}
