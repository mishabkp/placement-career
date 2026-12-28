import AppRouter from './routes';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SmoothCursor } from './components/ui/SmoothCursor';
import { FocusSoundWidget } from './components/ui/FocusSoundWidget';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SmoothCursor />
        <AppRouter />
        <FocusSoundWidget />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
