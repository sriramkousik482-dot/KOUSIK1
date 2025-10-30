import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useState } from 'react';
import dayjs from 'dayjs';

export default function AppointmentList({ appointments, onCancel, onEdit }) {
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  const handleDelete = () => {
    if (deleteDialog.id) {
      onCancel(deleteDialog.id);
      setDeleteDialog({ open: false, id: null });
    }
  };

  return (
    <>
      <Grid container spacing={3}>
        {appointments.map((appointment) => (
          <Grid item xs={12} sm={6} md={4} key={appointment.id}>
            <Card>
              <CardHeader
                avatar={
                  <Avatar>
                    {appointment.doctor.split(' ')[1][0]}
                  </Avatar>
                }
                title={appointment.doctor}
                subheader={appointment.department}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {dayjs(appointment.appointmentDate).format('MMM D, YYYY')} at{' '}
                  {dayjs(appointment.appointmentTime).format('h:mm A')}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {appointment.patientName}
                  <br />
                  {appointment.phoneNumber}
                </Typography>
                <Grid container spacing={1} sx={{ mt: 1 }}>
                  <Grid item>
                    <Chip
                      label={appointment.visitType}
                      color={appointment.visitType === 'New' ? 'primary' : 'secondary'}
                      size="small"
                    />
                  </Grid>
                  <Grid item>
                    <Chip
                      label={appointment.status}
                      color="success"
                      size="small"
                    />
                  </Grid>
                </Grid>
              </CardContent>
              <CardActions>
                <IconButton 
                  size="small" 
                  onClick={() => onEdit(appointment)}
                  aria-label="edit"
                >
                  <Edit />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => setDeleteDialog({ open: true, id: appointment.id })}
                  color="error"
                  aria-label="cancel"
                >
                  <Delete />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: null })}
      >
        <DialogTitle>Cancel Appointment</DialogTitle>
        <DialogContent>
          Are you sure you want to cancel this appointment?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, id: null })}>No</Button>
          <Button onClick={handleDelete} color="error" autoFocus>
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}