import {
  Box,
  Container,
  Typography,
  Divider,
  IconButton,
  Stack,
} from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import InstagramIcon from '@mui/icons-material/Instagram'
import FacebookIcon from '@mui/icons-material/Facebook'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'secondary.main',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={5}
          justifyContent="space-between"
          alignItems={{ xs: 'center', md: 'flex-start' }}
        >
          {/* Brand */}
          <Box textAlign={{ xs: 'center', md: 'right' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              א.ס. עיצובים
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75, maxWidth: 240 }}>
              ריהוט בהתאמה אישית – ספות, כורסאות ורהיטי נוי בעבודת יד.
            </Typography>
          </Box>

          {/* Contact */}
          <Box textAlign={{ xs: 'center', md: 'right' }}>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              פרטי התקשרות
            </Typography>
            <Stack spacing={1.5} alignItems={{ xs: 'center', md: 'flex-end' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2">054-XXX-XXXX</Typography>
                <PhoneIcon fontSize="small" sx={{ opacity: 0.75 }} />
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2">info@as-designs.co.il</Typography>
                <EmailIcon fontSize="small" sx={{ opacity: 0.75 }} />
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.75 }}>
                רחוב כהנמן 110 מול גשר קוקה קולה, בני ברק
              </Typography>
            </Stack>
          </Box>

          {/* Social */}
          <Box textAlign={{ xs: 'center', md: 'right' }}>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              עקבו אחרינו
            </Typography>
            <Stack
              direction="row"
              spacing={0.5}
              justifyContent={{ xs: 'center', md: 'flex-end' }}
            >
              <IconButton
                aria-label="Instagram"
                sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                aria-label="Facebook"
                sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}
              >
                <FacebookIcon />
              </IconButton>
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.15)' }} />

        <Typography variant="body2" textAlign="center" sx={{ opacity: 0.55 }}>
          © {new Date().getFullYear()} א.ס. עיצובים. כל הזכויות שמורות.
          <br/>
          עיצוב ופיתוח:  054racheli1@gmail.com
        </Typography>
      </Container>
    </Box>
  )
}
