import React from 'react';
import Header from './components/Header';

function App() {
  return (
    <div className="app">
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="title-xl">
              <span className="text-gradient">WILL × TND</span><br />
              合同ハッカソン
            </h1>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
              1週間で創り上げる、挑戦と学びのステージ。
            </p>
            <div className="glass-card" style={{ display: 'inline-block', padding: '1.5rem 3rem' }}>
              <p style={{ fontWeight: 700, fontSize: '1.2rem' }}>
                📣 開催のお知らせ
              </p>
              <p style={{ color: 'var(--text-muted)' }}>
                今回は 1週間 での開発・発表を行います。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" style={{ background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <h2 className="title-lg text-gradient" style={{ textAlign: 'center' }}>🗓️ 全体スケジュール</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>

            <div className="glass-card">
              <h3 className="title-md" style={{ color: 'var(--accent)' }}>2/8（日）昼頃</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>プロジェクト開始</p>
              <p style={{ color: 'var(--text-muted)' }}>ハッカソン用メンバーチャンネルを作成</p>
            </div>

            <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <h3 className="title-md" style={{ color: 'var(--primary)' }}>2/9（月）11:00〜</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>開会式（30分程度）</p>
              <ul style={{ listStyle: 'none', color: 'var(--text-muted)' }}>
                <li>・概要説明</li>
                <li>・テーマ決定（※当日ルーレットで決定）</li>
              </ul>
            </div>

            <div className="glass-card" style={{ borderLeft: '4px solid var(--secondary)' }}>
              <h3 className="title-md" style={{ color: 'var(--secondary)' }}>2/15（日）</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>発表 & 閉会式</p>
              <p style={{ color: 'var(--text-muted)' }}>
                夕方開始を予定しています。<br />
                ※開始時間は開会式中のアンケートで決定
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Theme Section */}
      <section id="theme">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0))' }}>
            <h2 className="title-lg text-gradient">🎯 テーマについて</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
              テーマは <strong>当日ルーレットで1つに決定</strong> します
            </p>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '2rem', textAlign: 'left' }}>
              <h3 className="title-md" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>💡 テーマ候補募集中！</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                「これ面白そう」「1週間で作れそう」という案があればぜひ共有してください。
              </p>
              <div className="btn btn-primary">案を共有する</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p style={{ color: 'var(--text-muted)' }}>
          © 2026 WILL × TND Joint Hackathon. Built for Hackathon Beginners.
        </p>
      </footer>
    </div>
  );
}

export default App;
