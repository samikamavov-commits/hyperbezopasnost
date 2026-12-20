import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'outline-light' | 'outline-dark';
  arrow?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
};

type ButtonAsButton = Common & { to?: undefined; href?: undefined; type?: 'button' | 'submit' | 'reset'; disabled?: boolean };
type ButtonAsLink = Common & { to: string; href?: undefined; type?: never; disabled?: never };
type ButtonAsAnchor = Common & { href: string; to?: undefined; type?: never; disabled?: never };

export function Button(props: ButtonAsButton | ButtonAsLink | ButtonAsAnchor) {
  const { children, className, variant = 'primary', arrow, onClick } = props;
  const cls = cn('btn', `btn-${variant}`, className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="arrow" size={18} aria-hidden="true" />}
    </>
  );

  if ('to' in props && props.to) {
    return <Link to={props.to} className={cls} onClick={onClick}>{content}</Link>;
  }
  if ('href' in props && props.href) {
    const external = props.href.startsWith('http');
    return (
      <a href={props.href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  const { type = 'button', disabled } = props as ButtonAsButton;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled}>{content}</button>;
}
