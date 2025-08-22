import AppRouter from './routes';
import ThemeProvider from './styles/theme';

function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}

export default App;
