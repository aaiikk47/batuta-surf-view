import type { ImgHTMLAttributes } from 'react';

const ICONS8_IDS = {
  surfing: '3kSQtPCy3MX7',
  boat: '94941',
  bed: '87309',
  location: '85353',
  whatsapp: '85396',
  mail: '86885',
  arrowRight: '85563',
} as const;

export type Icons8Name = keyof typeof ICONS8_IDS;

interface Icons8IconProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> {
  name: Icons8Name;
  size?: number;
  color?: string;
}

export function Icons8Icon({
  name,
  size = 18,
  color = '111111',
  className = '',
  alt = '',
  ...rest
}: Icons8IconProps) {
  const id = ICONS8_IDS[name];
  const hex = color.replace(/^#/, '');
  const src = `https://img.icons8.com/?id=${id}&format=png&size=48&color=${hex}`;
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      aria-hidden={alt === '' ? true : undefined}
      loading="eager"
      decoding="async"
      className={`inline-block shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      {...rest}
    />
  );
}
