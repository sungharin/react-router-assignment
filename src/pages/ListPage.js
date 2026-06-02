import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import lions from '../data';

function ListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const filter = searchParams.get('role') || '전체';
  const sort = searchParams.get('sort') || '이름순';

  const updateParams = (key, value) => {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    setSearchParams(next);
  };

  const filtered = lions
    .filter(l => filter === '전체' || l.role === filter)
    .filter(l => l.name.includes(search) || l.skill.includes(search))
    .sort((a, b) => sort === '이름순' ? a.name.localeCompare(b.name) : a.id - b.id);

  return (
    <div>
      <header style={styles.header}>
        <h1 style={styles.title}>🦁 Lions 멤버</h1>
        <p style={styles.sub}>작성자: 성하린</p>
      </header>

      <div style={styles.controls}>
        <input
          style={styles.input}
          placeholder="이름 또는 스킬 검색"
          value={search}
          onChange={e => updateParams('search', e.target.value)}
        />
        <select style={styles.select} value={filter} onChange={e => updateParams('role', e.target.value)}>
          {['전체', 'Frontend', 'Backend', 'Design'].map(r => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <select style={styles.select} value={sort} onChange={e => updateParams('sort', e.target.value)}>
          {['이름순', '등록순'].map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div style={styles.grid}>
        {filtered.map(lion => (
          <div key={lion.id} style={styles.card} onClick={() => navigate(`/lions/${lion.id}`)}>
            <div style={styles.emoji}>🦁</div>
            <h2 style={styles.name}>{lion.name}</h2>
            <span style={styles.badge}>{lion.role}</span>
            <p style={styles.team}>{lion.team} · {lion.grade}</p>
            <p style={styles.skill}>{lion.skill}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  header: { backgroundColor: '#1a1a2e', color: '#fff', padding: '2rem', textAlign: 'center' },
  title: { margin: 0, fontSize: '2rem' },
  sub: { margin: '0.5rem 0 0', color: '#a0aec0' },
  controls: { display: 'flex', gap: '0.75rem', padding: '1.5rem 2rem', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto' },
  input: { flex: 1, minWidth: '200px', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.95rem' },
  select: { padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '0.95rem', backgroundColor: '#fff' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem', padding: '0 2rem 2rem', maxWidth: '1200px', margin: '0 auto' },
  card: { backgroundColor: '#fff', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.15s', ':hover': { transform: 'translateY(-4px)' } },
  emoji: { fontSize: '2.5rem', marginBottom: '0.5rem' },
  name: { margin: '0 0 0.5rem', fontSize: '1.1rem', color: '#1a1a2e' },
  badge: { backgroundColor: '#667eea', color: '#fff', borderRadius: '99px', padding: '2px 12px', fontSize: '0.8rem' },
  team: { margin: '0.5rem 0 0.25rem', color: '#718096', fontSize: '0.85rem' },
  skill: { margin: 0, color: '#4a5568', fontSize: '0.85rem' },
};

export default ListPage;
