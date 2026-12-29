import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';
import SearchBar from '@theme/SearchBar';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">どのような事でお困りですか？</p>
        <div className={styles.centerSearch}>
          <SearchBar />
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout title="ホーム" description="自社システム操作マニュアル">
      <HomepageHeader />
      <main>
        <div className="container margin-top--md margin-bottom--xl">
          {/* 💡 3列×3行で綺麗に並ぶグリッド */}
          <div className={styles.tileGrid}>
            {/* 1. はじめての方へ */}
            <Link to="/docs/getting-started" className={styles.tileCard}>
              <div className={styles.tileIcon}>🔰</div>
              <h3>はじめての方へ</h3>
              <p>
                システムの全体像や、初期設定など最初に読んでいただくガイドです。
              </p>
            </Link>

            {/* 2.機能  */}
            <Link to="/docs/feature" className={styles.tileCard}>
              <div className={styles.tileIcon}>📦</div>
              <h3>機能</h3>
              <p>
                入荷・出荷・在庫管理など、各機能の操作方法をまとめています。
              </p>
            </Link>

            {/* 3. 運用 */}
            <Link to="/docs/operation" className={styles.tileCard}>
              <div className={styles.tileIcon}>🚚</div>
              <h3>運用</h3>
              <p>
                基本運用についてまとめています。
              </p>
            </Link>

            {/* 4. 設定 */}
            <Link to="/docs/settings" className={styles.tileCard}>
              <div className={styles.tileIcon}>🔧</div>
              <h3>設定</h3>
              <p>
                各種環境設定や、アカウント権限などの管理機能の設定方法です。
              </p>
            </Link>

            {/* 5. エラー */}
            <Link to="/docs/error" className={styles.tileCard}>
              <div className={styles.tileIcon}>❌</div>
              <h3>エラー</h3>
              <p>
                エラーの解決策はこちら
              </p>
            </Link>


            {/* 6. faq */}
            <Link to="/docs/faq" className={styles.tileCard}>
              <div className={styles.tileIcon}>💡</div>
              <h3>よくある質問</h3>
              <p>
                エラー発生時の対処法や、操作で困った際によく検索される解決策をまとめています。
              </p>
            </Link>

            {/* 7. inquiry */}
            <Link to="/docs/inquiry" className={styles.tileCard}>
              <div className={styles.tileIcon}>�</div>
              <h3>お問い合わせ対応ポリシー</h3>
              <p>
                お問い合わせの際のご連絡方法など
              </p>
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
