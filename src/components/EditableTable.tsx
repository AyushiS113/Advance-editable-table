import { useMemo, useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import Papa from 'papaparse';
import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import { useTableStore, Employee } from '../store/tableStore';
import Toolbar from './Toolbar';

export default function EditableTable() {
  const { rows, setRows } = useTableStore();

  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Employee | null>(null);
  const [undoData, setUndoData] = useState<Employee | null>(null);

  const filteredRows = useMemo(() => {
    return rows.filter((row) =>
      row.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [rows, search]);

  const handleEdit = (row: Employee) => {
    setEditingId(row.id);
    setEditData({ ...row });
  };

  const handleSave = () => {
    if (!editData) return;

    const original = rows.find((r) => r.id === editData.id);
    if (original) {
      setUndoData(original);
    }

    const updated = rows.map((r) =>
      r.id === editData.id ? editData : r
    );

    setRows(updated);
    setEditingId(null);
  };

  const handleUndo = () => {
    if (!undoData) return;

    const updated = rows.map((r) =>
      r.id === undoData.id ? undoData : r
    );

    setRows(updated);
    setUndoData(null);
  };

  const exportCSV = () => {
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'table-data.csv';
    link.click();
  };

  const Row = ({ index, style }: any) => {
    const row = filteredRows[index];
    const isEditing = editingId === row.id;

    return (
      <Box
        style={style}
        display="flex"
        alignItems="center"
        borderBottom="1px solid #ddd"
        px={2}
        gap={2}
      >
        <Typography width={50}>{row.id}</Typography>

        {isEditing ? (
          <>
            <TextField
              size="small"
              value={editData?.name || ''}
              onChange={(e) =>
                setEditData((prev) =>
                  prev ? { ...prev, name: e.target.value } : null
                )
              }
            />

            <TextField
              size="small"
              value={editData?.email || ''}
              onChange={(e) =>
                setEditData((prev) =>
                  prev ? { ...prev, email: e.target.value } : null
                )
              }
            />

            <TextField
              size="small"
              type="number"
              value={editData?.salary || 0}
              onChange={(e) =>
                setEditData((prev) =>
                  prev
                    ? { ...prev, salary: Number(e.target.value) }
                    : null
                )
              }
            />

            <Button onClick={handleSave}>Save</Button>
            <Button onClick={() => setEditingId(null)}>Cancel</Button>
          </>
        ) : (
          <>
            <Typography width={180}>{row.name}</Typography>
            <Typography width={240}>{row.email}</Typography>
            <Typography width={120}>{row.salary}</Typography>

            <Button onClick={() => handleEdit(row)}>Edit</Button>
          </>
        )}
      </Box>
    );
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Toolbar
        search={search}
        setSearch={setSearch}
        exportCSV={exportCSV}
        clearFilters={() => setSearch('')}
      />

      <Stack direction="row" spacing={2} mb={2}>
        <Button variant="contained" onClick={handleUndo}>
          Undo
        </Button>
      </Stack>

      <Box
        display="flex"
        gap={2}
        borderBottom="2px solid black"
        pb={1}
        mb={1}
        px={2}
      >
        <Typography width={50}>ID</Typography>
        <Typography width={180}>Name</Typography>
        <Typography width={240}>Email</Typography>
        <Typography width={120}>Salary</Typography>
      </Box>

      <List
        height={600}
        itemCount={filteredRows.length}
        itemSize={60}
        width={'100%'}
      >
        {Row}
      </List>
    </Paper>
  );
}