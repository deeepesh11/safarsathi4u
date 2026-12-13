import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  narrow?: boolean;
  className?: string;
}

/** Max-width page container — prefer Section's built-in container when possible. */
const Container: React.FC<ContainerProps> = ({
  children,
  narrow = false,
  className = '',
}) => (
  <div className={`${narrow ? 'container-narrow' : 'container-page'} ${className}`.trim()}>
    {children}
  </div>
);

export default Container;
