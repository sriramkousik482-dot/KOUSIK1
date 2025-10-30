import { useState } from 'react';
import { ThemeProvider, CssBaseline, Container, Stack, Divider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';
import theme from './theme';

function App() {
  const [appointments, setAppointments] = useState([]);
  const [editAppointment, setEditAppointment] = useState(null);

  const handleAddAppointment = (appointment) => {
    if (editAppointment) {
      setAppointments(appointments.map(app => 
        app.id === editAppointment.id ? { ...appointment, id: app.id } : app
      ));
      setEditAppointment(null);
    } else {
      setAppointments([...appointments, { ...appointment, id: Date.now(), status: 'Booked' }]);
    }
  };

  const handleCancelAppointment = (id) => {
    setAppointments(appointments.filter(app => app.id !== id));
  };

  const handleEditAppointment = (appointment) => {
    setEditAppointment(appointment);
  };

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Stack spacing={4}>
            <AppointmentForm 
              onSubmit={handleAddAppointment}
              editAppointment={editAppointment}
            />
            <Divider />
            <AppointmentList 
              appointments={appointments}
              onCancel={handleCancelAppointment}
              onEdit={handleEditAppointment}
            />
          </Stack>
        </Container>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;