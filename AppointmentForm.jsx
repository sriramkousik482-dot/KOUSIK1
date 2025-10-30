import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  FormControlLabel,
  InputLabel,
  RadioGroup,
  Radio,
  Checkbox,
  Button,
  Box,
  Snackbar,
  FormHelperText,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';

const doctors = [
  { name: 'Dr. Rao', department: 'Cardiology' },
  { name: 'Dr. Meera', department: 'Dermatology' },
  { name: 'Dr. Arjun', department: 'Pediatrics' },
];

const departments = ['Cardiology', 'Dermatology', 'Pediatrics', 'General Medicine'];

const initialFormState = {
  patientName: '',
  phoneNumber: '',
  email: '',
  doctor: '',
  department: '',
  appointmentDate: null,
  appointmentTime: null,
  visitType: 'New',
  symptoms: '',
  consent: false,
};

export default function AppointmentForm({ onSubmit, editAppointment }) {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [showSnackbar, setShowSnackbar] = useState(false);

  useEffect(() => {
    if (editAppointment) {
      setFormData({
        ...editAppointment,
        appointmentDate: dayjs(editAppointment.appointmentDate),
        appointmentTime: dayjs(editAppointment.appointmentTime),
      });
    }
  }, [editAppointment]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.patientName) newErrors.patientName = 'Name is required';
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Enter a valid 10-digit number';
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    
    if (!formData.doctor) newErrors.doctor = 'Please select a doctor';
    if (!formData.department) newErrors.department = 'Please select a department';
    if (!formData.appointmentDate) newErrors.appointmentDate = 'Date is required';
    if (!formData.appointmentTime) newErrors.appointmentTime = 'Time is required';
    if (!formData.consent) newErrors.consent = 'You must agree to clinic policies';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData(initialFormState);
      setShowSnackbar(true);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <>
      <Card>
        <CardHeader title="Book Appointment" />
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Patient Name"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  error={!!errors.patientName}
                  helperText={errors.patientName}
                  required
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  error={!!errors.phoneNumber}
                  helperText={errors.phoneNumber}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.doctor} required>
                  <InputLabel>Doctor</InputLabel>
                  <Select
                    value={formData.doctor}
                    onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                    label="Doctor"
                  >
                    {doctors.map((doctor) => (
                      <MenuItem key={doctor.name} value={doctor.name}>
                        {doctor.name} – {doctor.department}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.doctor && <FormHelperText>{errors.doctor}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth error={!!errors.department} required>
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    label="Department"
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>
                        {dept}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.department && <FormHelperText>{errors.department}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <DatePicker
                  label="Appointment Date"
                  value={formData.appointmentDate}
                  onChange={(date) => setFormData({ ...formData, appointmentDate: date })}
                  disablePast
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: !!errors.appointmentDate,
                      helperText: errors.appointmentDate
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TimePicker
                  label="Appointment Time"
                  value={formData.appointmentTime}
                  onChange={(time) => setFormData({ ...formData, appointmentTime: time })}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      error: !!errors.appointmentTime,
                      helperText: errors.appointmentTime
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <RadioGroup
                  row
                  value={formData.visitType}
                  onChange={(e) => setFormData({ ...formData, visitType: e.target.value })}
                >
                  <FormControlLabel value="New" control={<Radio />} label="New Visit" />
                  <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
                </RadioGroup>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Symptoms / Notes"
                  value={formData.symptoms}
                  onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                  inputProps={{ maxLength: 200 }}
                  helperText={`${formData.symptoms.length}/200`}
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl error={!!errors.consent}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      />
                    }
                    label="I agree to clinic policies"
                  />
                  {errors.consent && <FormHelperText>{errors.consent}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={Object.keys(errors).length > 0}
                  >
                    {editAppointment ? 'Update Appointment' : 'Book Appointment'}
                  </Button>
                  <Button type="button" variant="outlined" onClick={handleReset}>
                    Reset
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      <Snackbar
        open={showSnackbar}
        autoHideDuration={6000}
        onClose={() => setShowSnackbar(false)}
        message="Appointment booked successfully"
      />
    </>
  );
}