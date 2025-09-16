
import './App.css';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme/theme.d';
import InvoiceDashboard from './pages/invoice.dashboard';


function App() {
  return (
    <ThemeProvider theme={theme}>
      <InvoiceDashboard/>
    </ThemeProvider>
  );
}

export default App;
