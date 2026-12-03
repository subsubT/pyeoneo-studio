import Link from 'next/link';
import styles from './plugin.module.css';

const pages = [
  { id: 'support', title: '지원·문의' },
  { id: 'privacy', title: '개인정보처리방침' },
  { id: 'terms', title: '이용약관' },
];

const email = 'loen01519@gmail.com';
const operator = '윤섭 김';

export function ContactLink({ subject }) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  return (
    <a className={styles.email} href={`mailto:${email}${query}`}>
      {email}
    </a>
  );
}

export function EffectiveDate() {
  return <time dateTime="2026-12-03">2026년 12월 3일</time>;
}

export default function PluginPage({ page, intro, children }) {
  const { title } = pages.find(({ id }) => id === page);

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="평어담 홈페이지">
            <img src="/icon.svg?v=quote-bowl-1" width="38" height="38" alt="" />
            <span>평어담</span>
          </Link>
          <nav className={styles.nav} aria-label="평어담 플러그인 안내">
            {pages.map(({ id, title }) => (
              <Link
                key={id}
                href={`/plugin/${id}`}
                aria-current={page === id ? 'page' : undefined}
              >
                {title}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.product}>평어담 ChatGPT 플러그인</p>
          <h1>{title}</h1>
          <p className={styles.intro}>{intro}</p>
        </div>
        <div className={styles.content}>{children}</div>
      </main>

      <footer className={styles.footer}>
        <span>평어담</span>
        <span>운영자 {operator}</span>
      </footer>
    </div>
  );
}
