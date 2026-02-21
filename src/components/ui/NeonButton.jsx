function NeonButton({ children, as = 'button', className = '', ...rest }) {
  const Component = as;

  return (
    <Component className={`neon-button ${className}`} {...rest}>
      {children}
    </Component>
  );
}

export default NeonButton;
