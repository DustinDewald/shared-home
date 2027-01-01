import { useState } from 'react';
import { Card } from './components/ui/card/card';
import Navbar from './features/navbar/navbar';
import { RegisterForm } from './features/auth/registerForm';
import { LoginForm } from './features/auth/loginForm';
import { useAuth } from './context/authContext';
import { TasksForm } from './features/tasks/tasksForm';
import { TasksPage } from './features/tasks/tasksPage';

export default function App() {
  const { user, isLoading } = useAuth();
  const [page, setPage] = useState('home');

  if (isLoading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Lade Sitzung...</div>;
  }

  return (
    <div style={{ padding: '20px', margin: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 25 }}>
      <Navbar navigateTo={setPage} activePage={page} />

      <main style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: 50 }}>
        {page === 'home' && (
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 20 }}>
            <h1 style={{ textAlign: 'center' }}>Shared Home (Working Title)</h1>

            {user && (
              <Card type="square" shadow={true} width={'50%'} innerLayout="columnStart">
                <h2>Willkommen zurück, {user.username}!</h2>
                <p>Eingeloggt als: {user.email}</p>
              </Card>
            )}
          </div>
        )}
        {page === 'chores' && <TasksPage/>}
        {page === 'register' && <RegisterForm onSuccess={() => setPage('home')} />}
        {page === 'login' && <LoginForm onSuccess={() => setPage('home')} />}
      </main>
    </div>
  );
}
