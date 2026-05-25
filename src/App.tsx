import { Container, Typography } from '@mui/material';
import EditableTable from './components/EditableTable';

export default function App() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Typography variant="h4" mb={3}>
        Advanced Editable Data Table
      </Typography>

      <EditableTable />
    </Container>
  );
}