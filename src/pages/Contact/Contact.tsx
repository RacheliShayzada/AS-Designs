import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Stack,
  Paper,
  Alert,
  Snackbar,
} from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

const contactDetails = [
  { icon: <PhoneIcon />, label: 'טלפון', value: '054-XXX-XXXX' },
  { icon: <EmailIcon />, label: 'אימייל', value: 'info@as-designs.co.il' },
  { icon: <LocationOnIcon />, label: 'כתובת', value: 'רחוב כהנמן 110 מול גשר קוקה קולה, בני ברק' },
  {
    icon: <AccessTimeIcon />,
    label: 'שעות פעילות',
    value: "א'–ה' 09:00–19:00 | ו' 09:00–14:00",
  },
]

interface FormState {
  name: string
  phone: string
  email: string
  message: string
}

type FormErrors = Partial<FormState>

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = 'שם הוא שדה חובה'
    if (!form.phone.trim()) next.phone = 'טלפון הוא שדה חובה'
    if (!form.email.trim()) {
      next.email = 'אימייל הוא שדה חובה'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'כתובת אימייל אינה תקינה'
    }
    if (!form.message.trim()) next.message = 'הודעה היא שדה חובה'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm({ name: '', phone: '', email: '', message: '' })
    }
  }

  return (
    <Box>
      {/* Page Header */}
      <Box
        sx={{
          bgcolor: 'secondary.main',
          color: 'white',
          py: { xs: 9, md: 13 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="overline"
            sx={{ opacity: 0.65, letterSpacing: 4, fontSize: '0.78rem' }}
          >
            נשמח לשמוע מכם
          </Typography>
          <Typography variant="h2" fontWeight={700} mt={1}>
            צור קשר
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.82, mt: 2, fontSize: '1.05rem' }}>
            יש לכם שאלה? רוצים להתחיל פרויקט? השאירו פרטים ונחזור אליכם בהקדם
          </Typography>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 7, md: 11 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={7}>
            {/* Contact Info */}
            <Grid item xs={12} md={5}>
              <Typography variant="h5" fontWeight={700} gutterBottom mb={1}>
                פרטי התקשרות
              </Typography>
              <Typography variant="body1" color="text.secondary" mb={5} lineHeight={1.7}>
                אנחנו כאן לכל שאלה, התייעצות, או כדי לתאם פגישה בשואורום שלנו.
              </Typography>
              <Stack spacing={3}>
                {contactDetails.map((info) => (
                  <Box
                    key={info.label}
                    sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'primary.main',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {info.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                        mb={0.25}
                      >
                        {info.label}
                      </Typography>
                      <Typography variant="body1" fontWeight={500}>
                        {info.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Grid>

            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 5 },
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                }}
              >
                <Typography variant="h5" fontWeight={700} mb={4}>
                  שלחו לנו הודעה
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="שם מלא"
                        fullWidth
                        required
                        value={form.name}
                        onChange={handleChange('name')}
                        error={!!errors.name}
                        helperText={errors.name}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="טלפון"
                        fullWidth
                        required
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        error={!!errors.phone}
                        helperText={errors.phone}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="כתובת אימייל"
                        fullWidth
                        required
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        error={!!errors.email}
                        helperText={errors.email}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="הודעה"
                        fullWidth
                        required
                        multiline
                        rows={5}
                        placeholder="ספרו לנו על הפרויקט שלכם..."
                        value={form.message}
                        onChange={handleChange('message')}
                        error={!!errors.message}
                        helperText={errors.message}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                      >
                        שלחו הודעה
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Snackbar
        open={submitted}
        autoHideDuration={5000}
        onClose={() => setSubmitted(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSubmitted(false)} variant="filled">
          תודה! הודעתך התקבלה בהצלחה. ניצור קשר בהקדם.
        </Alert>
      </Snackbar>
    </Box>
  )
}
