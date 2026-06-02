import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import lions from '../data';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lion = lions.find(l => l.id === Number(id));

  if (!lion) {
    return (
      <div style={styles.notFound}>
        <p>멤버를 찾을 수 없습니다.</p>
        <button style={styles.backBtn} onClick={() => navigate('/')}>목록으로</button>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      <button style={styles.backBtn} onClick={() => navigate(-1)}>← 목록으로</button>
      <div style={styles.card}>
        <div style={styles.emoji}>🦁</div>
        <h1 style={styles.name}>{lion.name}</h1>
        <span style={styles.badge}>{lion.role}</span>
        <div style={styles.infoGrid}>
          {[
            { label: '팀', value: lion.team },
            { label: '학년', value: lion.grade },
            { label: '스킬', value: lion.skill },
          ].map(item => (
            <div key={item.label} style={styles.infoItem}>
              <span style={styles.label}>{item.label}</span>
              <span style={styles.value}>{item.value}</span>
            </div>
          ))}
        </div>
        <p style={styles.intro}>{lion.intro}</p>
      </div>
    </div>
  );
}

const styles = {
  wrap: { maxWidth: '600px', margin: '0 auto', padding: '2rem' },
  notFound: { textAlign: 'center', padding: '4rem' },
  backBtn: { backgroundColor: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.5rem 1.25rem', cursor: 'pointer', fontSize: '0.95rem', marginBottom: '1.5rem' },
  card: { backgroundColor: '#fff', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center' },
  emoji: { fontSize: '4rem', marginBottom: '1rem' },
  name: { margin: '0 0 0.75rem', fontSize: '1.8rem', color: '#1a1a2e' },
  badge: { backgroundColor: '#667eea', color: '#fff', borderRadius: '99px', padding: '4px 16px', fontSize: '0.9rem' },
  infoGrid: { margin: '1.5rem 0', textAlign: 'left', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' },
  infoItem: { display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f0f0f0' },
  label: { color: '#718096', fontWeight: '500' },
  value: { color: '#2d3748' },
  intro: { color: '#4a5568', lineHeight: '1.7', marginTop: '1rem', textAlign: 'left' },
};

export default DetailPage;
