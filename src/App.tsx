import AppRouter from './routes';
import { AuthProvider } from './context/AuthContext';
import { SmoothCursor } from './components/ui/SmoothCursor';

function App() {
  return (
    <AuthProvider>
      <SmoothCursor />
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
