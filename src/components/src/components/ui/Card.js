// src/components/ui/Card.js

export default function Card({ 
  children, 
  className = '', 
  hover = false,
  gradient = false,
  onClick,
  ...props 
}) {
  const baseStyles = "rounded-xl border border-gray-800 overflow-hidden";
  const hoverStyles = hover ? "transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer hover:-translate-y-1" : "";
  const gradientStyles = gradient ? "bg-gradient-to-br from-gray-800/50 to-gray-900/50" : "bg-gray-800/50";
  const backdropStyles = "backdrop-blur-sm";

  return (
    <div
      onClick={onClick}
      className={`
        ${baseStyles}
        ${hoverStyles}
        ${gradientStyles}
        ${backdropStyles}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

// Card Header
export function CardHeader({ children, className = '' }) {
  return (
    <div className={`p-4 border-b border-gray-700/50 ${className}`}>
      {children}
    </div>
  );
}

// Card Body
export function CardBody({ children, className = '' }) {
  return (
    <div className={`p-4 ${className}`}>
      {children}
    </div>
  );
}

// Card Footer
export function CardFooter({ children, className = '' }) {
  return (
    <div className={`p-4 border-t border-gray-700/50 ${className}`}>
      {children}
    </div>
  );
}