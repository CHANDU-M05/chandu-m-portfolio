const ContrastButton = ({
  href,
  onClick,
  type = 'button',
  className = '',
  theme = 'dark', // 'dark' for dark sections/Hero/Navbar/Contact, 'light' for white backgrounds
  children,
  icon,
  ...props
}) => {
  const isLink = !!href;

  // Outer container base classes
  const baseStyles =
    'inline-flex items-center gap-0 rounded-full border overflow-hidden transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 group font-bold tracking-wider uppercase text-[10px] sm:text-xs select-none cursor-pointer';

  // Contrast themes mapping
  const themeStyles =
    theme === 'dark'
      ? 'bg-black/30 border-white/20 text-white hover:border-primary/50 hover:shadow-[0_10px_20px_var(--accent-glow)] shadow-md'
      : 'bg-white border-gray-300 text-gray-900 hover:border-primary/30 hover:shadow-[0_10px_20px_rgba(0,0,0,0.05)] shadow-sm';

  // Left side label text styles
  const textStyles =
    'px-5 py-2.5 flex items-center justify-center transition-colors duration-300 self-stretch';
  const textBgHover = theme === 'dark' ? 'group-hover:bg-white/10' : 'group-hover:bg-gray-50';

  // Split divider border style
  const dividerStyles =
    theme === 'dark'
      ? 'w-[1px] h-5 bg-white/20 group-hover:bg-primary/30 transition-colors self-center'
      : 'w-[1px] h-5 bg-gray-200 group-hover:bg-primary/20 transition-colors self-center';

  // Right side action icon wrapper styles
  const iconStyles =
    'px-3.5 bg-primary text-white flex items-center justify-center transition-all duration-300 group-hover:bg-primaryHover self-stretch';

  const content = (
    <>
      <span className={`${textStyles} ${textBgHover}`}>{children}</span>
      {icon && (
        <>
          <span className={dividerStyles} />
          <span className={iconStyles}>
            <span className="transform group-hover:translate-x-0.5 transition-transform flex items-center justify-center">
              {icon}
            </span>
          </span>
        </>
      )}
    </>
  );

  if (isLink) {
    return (
      <a href={href} onClick={onClick} className={`${baseStyles} ${themeStyles} ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${themeStyles} ${className}`} {...props}>
      {content}
    </button>
  );
};

export default ContrastButton;
