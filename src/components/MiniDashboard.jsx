import { useState, useEffect } from 'react';
import axios from 'axios';

export default function MiniDashboard() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(''); // State untuk filter status

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    setLoading(true);
    setError(null);
    try {
      // Mengambil data 20 karakter anime Rick & Morty
      const response = await axios.get('https://rickandmortyapi.com/api/character');
      setCharacters(response.data.results);
    } catch (err) {
      setError('Gagal memuat data API Rick & Morty.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Logika gabungan: Filter pencarian nama DAN filter status hidup/mati
  const filteredCharacters = characters.filter((char) => {
    const matchesSearch = char.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === '' || char.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem', color: '#fff' }}>Mengambil Data Anime...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '2rem' }}>{error}</div>;

  return (
    <div style={styles.dashboardContainer}>
      <h2 style={styles.title}>🚀 PjBL: Rick & Morty Mini Dashboard</h2>
      <p style={styles.subtitle}>Mengintegrasikan API Publik secara Mandiri</p>

      {/* Area Kontrol (Search & Filter dropdown) */}
      <div style={styles.controlBox}>
        <input
          type="text"
          placeholder="Cari nama karakter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.inputSearch}
        />
        
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)} 
          style={styles.selectFilter}
        >
          <option value="">Semua Status</option>
          <option value="alive">Alive (Hidup)</option>
          <option value="dead">Dead (Mati)</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      <p style={{ color: '#aaa', marginBottom: '1.5rem' }}>
        Menemukan <strong>{filteredCharacters.length}</strong> karakter
      </p>

      {/* Grid Layout untuk Kartu Karakter */}
      <div style={styles.cardGrid}>
        {filteredCharacters.map((char) => (
          <div key={char.id} style={styles.card}>
            <img src={char.image} alt={char.name} style={styles.cardImage} />
            <div style={styles.cardBody}>
              <h4 style={styles.charName}>{char.name}</h4>
              <p style={styles.charText}>
                <span style={{
                  ...styles.statusDot,
                  backgroundColor: char.status === 'Alive' ? '#2ecc71' : char.status === 'Dead' ? '#e74c3c' : '#f1c40f'
                }}></span>
                {char.status} - {char.species}
              </p>
              <p style={styles.charSubtext}>Lokasi Terakhir:</p>
              <p style={styles.charLocation}>{char.location.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  dashboardContainer: {
    backgroundColor: '#202329',
    padding: '2rem',
    borderRadius: '12px',
    color: 'white',
    marginTop: '3rem',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
  },
  title: {
    margin: '0 0 5px 0',
    color: '#ff9900',
  },
  subtitle: {
    margin: '0 0 2rem 0',
    color: '#9e9e9e',
  },
  controlBox: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  },
  inputSearch: {
    flex: 2,
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
    backgroundColor: '#333',
    color: 'white',
    minWidth: '200px',
  },
  selectFilter: {
    flex: 1,
    padding: '12px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
    backgroundColor: '#333',
    color: 'white',
    cursor: 'pointer',
    minWidth: '150px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#3c3e44',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'left',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  cardBody: {
    padding: '12px',
  },
  charName: {
    margin: '0 0 5px 0',
    fontSize: '18px',
    color: '#f5f5f5',
  },
  charText: {
    margin: '0 0 10px 0',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  charSubtext: {
    margin: '0',
    fontSize: '12px',
    color: '#9e9e9e',
  },
  charLocation: {
    margin: '3px 0 0 0',
    fontSize: '14px',
    color: '#f5f5f5',
  },
};