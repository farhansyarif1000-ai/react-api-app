import { useState, useEffect } from 'react';
import axios from 'axios';
import UserTable from './UserTable';
import LoadingSpinner from './LoadingSpinner';

export default function UserList() {
  // 1. Inisialisasi State (Pelajaran Modul 1 Hooks)
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 2. Memicu fungsi penarikan data saat halaman pertama dimuat (Modul 1 Hooks)
  useEffect(() => {
    fetchUsers();
  }, []);

  // 3. Fungsi Utama untuk Mengambil Data dari API Backend (Menggunakan Axios)
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(response.data); // Menyimpan array data dari backend ke state users
    } catch (err) {
      setError('Gagal mengambil data. Periksa koneksi internet Anda.');
      console.error('API Error:', err);
    } finally {
      setLoading(false); // Mematikan spinner loading setelah selesai
    }
  };

  // 4. Logika Pencarian Data (Memfilter nama atau email sesuai input ketikan)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 5. CONDITIONAL RENDERING (Jika status loading aktif)
  if (loading) return <LoadingSpinner />;
  
  // 6. CONDITIONAL RENDERING (Jika status error aktif)
  if (error) {
    return (
      <div style={styles.errorContainer}>
        <p style={styles.errorText}>{error}</p>
        <button onClick={fetchUsers} style={styles.retryButton}>
          Coba Lagi
        </button>
      </div>
    );
  }

  // 7. Render Tampilan Utama Dashboard jika Sukses
  return (
    <div style={styles.container}>
      <h2>Daftar Pengguna</h2>
      
      {/* Input Kolom Pencarian */}
      <input
        type="text"
        placeholder="Cari nama atau email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />

      {/* Informasi Dinamis Jumlah Data */}
      <p style={styles.infoText}>
        Menampilkan <strong>{filteredUsers.length}</strong> dari {users.length} pengguna
      </p>

      {/* Melempar hasil filter data ke komponen Tabel lewat Props */}
      <UserTable users={filteredUsers} />

      {/* Tombol Segarkan Data */}
      <button onClick={fetchUsers} style={styles.refreshButton}>
        Refresh Data
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: '1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  searchInput: {
    width: '100%',
    padding: '12px',
    marginBottom: '1rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '16px',
    boxSizing: 'border-box',
  },
  infoText: {
    color: '#555',
    marginBottom: '1rem',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '2rem',
  },
  errorText: {
    color: '#e74c3c',
    marginBottom: '1rem',
    fontWeight: 'bold',
  },
  retryButton: {
    padding: '8px 16px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  refreshButton: {
    marginTop: '1.5rem',
    padding: '10px 20px',
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
  },
};