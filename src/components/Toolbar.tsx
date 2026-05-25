import { Button, TextField, Stack } from '@mui/material';

interface Props {
  search: string;
  setSearch: (value: string) => void;
  exportCSV: () => void;
  clearFilters: () => void;
}

export default function Toolbar({
  search,
  setSearch,
  exportCSV,
  clearFilters,
}: Props) {
  return (
    <Stack direction="row" spacing={2} mb={2}>
      <TextField
        label="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Button variant="contained" onClick={clearFilters}>
        Clear Filters
      </Button>
      <Button variant="outlined" onClick={exportCSV}>
        Export CSV
      </Button>
    </Stack>
  );
}