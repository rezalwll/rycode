import styles from './missing.module.css';

import { getTranslations } from '@/lib/i18n-server';

const stars = [
  [85, 16],
  [13, 112],
  [128, 112],
  [98, 66],
  [98, 160],
  [175, 43],
  [225, 12],
  [274, 46],
  [284, 117],
  [234, 165],
  [182, 132],
  [352, 111],
  [419, 14],
  [441, 76],
  [441, 159],
  [476, 111],
];

export async function NotFoundHeroSection() {
  const { t, href } = await getTranslations();
  return (
    <section className={styles.scene} data-missing="">
      <div className={styles.sky}>
        <svg
          viewBox="0 0 490 182"
          role="img"
          aria-label="404"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M85 16 13 112H128M98 66V160M175 43 225 12 274 46 284 117 234 165 182 132 175 43ZM419 14 352 111H476M441 76V159"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          {stars.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <circle r="8" fill="#70caff" opacity=".24" />
              <path d="M0-10 2-2 10 0 2 2 0 10-2 2-10 0-2-2Z" fill="white" />
            </g>
          ))}
        </svg>
        <h1>{t('Page not found')}</h1>
        <p>
          {t('This address is off our map. Find your way back to the studio.')}
        </p>
        <div className={styles.links}>
          {/* Leave the global 404 document with a full navigation. */}
          <a href={href('/')}>
            {t('Back to the studio')}
            <span aria-hidden="true">→</span>
          </a>
          <a href={href('/work')}>{t('Explore our work')}</a>
        </div>
      </div>
    </section>
  );
}
