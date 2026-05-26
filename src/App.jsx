import UserList from './components/UserList';
import AddUserForm from './components/AddUserForm';
import MiniDashboard from './components/MiniDashboard'; // <--- Impor Tugas Mandiri PjBL
import './App.css';

function App() {
  return (
    <div className="App">
      <header style={styles.header}>
        <h1 style={styles.title}>React Integrasi API</h1>
        <p style={styles.subtitle}>Tugas Praktikum 1, Praktikum 2, & Tugas Mandiri (PjBL)</p>
      </header>
      
      <main style={styles.mainContent}>
        {/* Praktikum 2 */}
        <AddUserForm />
        
        <hr style={styles.divider} />

        {/* Praktikum 1 */}
        <UserList />

        <hr style={styles.divider} />

        {/* ================================================== */}
        {/* TUGAS MANDIRI (PjBL): RICK & MORTY DASHBOARD       */}
        {/* ================================================== */}
        <MiniDashboard />
      </main>
    </div>
  );
}

const styles = {
  header: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '2rem 1rem',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  title: {
    margin: 0,
    fontSize: '2rem',
  },
  subtitle: {
    margin: '0.5rem 0 0 0',
    opacity: 0.8,
  },
  mainContent: {
    padding: '2rem 1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  divider: {
    margin: '4rem 0',
    border: '0',
    borderTop: '3px double #bbb',
  },
};

export default App;