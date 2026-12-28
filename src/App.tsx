import AppRouter from './routes';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SmoothCursor } from './components/ui/SmoothCursor';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SmoothCursor />
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
