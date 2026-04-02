'use client';

import Image from 'next/image';
import { iconUrl } from '@/lib/items';

interface HexIconProps {
  name: string;
  size?: 'lg' | 'sm';
}

export default function HexIcon({ name, size = 'lg' }: HexIconProps) {
  const url = iconUrl(name);
  const abbr =
    name.replace(/[^A-Z]/g, '').slice(0, 2) || name.slice(0, 2).toUpperCase();

  const dim = size === 'lg' ? 78 : 30;

  return (
    <div
      className={`hex-wrap ${size}`}
      style={{
        width: dim,
        height: dim,
        position: 'relative',
        clipPath: 'polygon(50% 0%,95% 25%,95% 75%,50% 100%,5% 75%,5% 25%)',
        flexShrink: 0,
      }}
    >
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={name}
          width={dim}
          height={dim}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            const img = e.currentTarget;
            img.style.display = 'none';
            const fb = img.nextElementSibling as HTMLElement | null;
            if (fb) fb.style.display = 'flex';
          }}
        />
      ) : null}
      <div
        className="hex-fallback"
        style={{
          display: url ? 'none' : 'flex',
          width: '100%',
          height: '100%',
          background: 'var(--bg3)',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--muted)',
          fontFamily: "'Cinzel', serif",
          fontSize: size === 'lg' ? '0.85rem' : '0.55rem',
          fontWeight: 700,
        }}
      >
        {abbr}
      </div>
    </div>
  );
}
