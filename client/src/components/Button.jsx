import { ArrowUpRight } from 'lucide-react';

export default function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const classes = `btn btn-${variant} ${className}`.trim();
  if (href) return <a className={classes} href={href} {...props}>{children}<ArrowUpRight size={15} /></a>;
  return <button className={classes} {...props}>{children}<ArrowUpRight size={15} /></button>;
}