import { Box, Container, Typography, Grid, Stack, Divider, Paper } from '@mui/material'
import {
  Verified as VerifiedIcon,
  Groups as GroupsIcon,
  WorkspacePremium as WorkspacePremiumIcon,
} from '@mui/icons-material'

const milestones = [
  { year: '2005', text: 'הקמת סדנת העיצוב הראשונה בראשון לציון' },
  { year: '2010', text: 'הרחבת הפעילות לעיצוב מותאם אישית ללקוחות פרטיים' },
  { year: '2016', text: 'זכייה בפרס האומנות והריהוט הישראלי' },
  { year: '2020', text: 'פתיחת שואורום חדיש ומרשים' },
  { year: '2024', text: 'מעל 1,000 פרויקטים מוצלחים ברחבי הארץ' },
]

const values = [
  {
    icon: <VerifiedIcon fontSize="large" color="primary" />,
    title: 'איכות ללא פשרות',
    desc: 'אנו בוחרים בקפידה כל חומר גלם ומשתמשים בטכניקות ייצור מסורתיות ומודרניות גם יחד.',
  },
  {
    icon: <GroupsIcon fontSize="large" color="primary" />,
    title: 'שיתוף פעולה עם הלקוח',
    desc: 'כל פרויקט מתחיל בהקשבה עמוקה לצרכים ולחלומות של הלקוח, ומסתיים בחיוך של שביעות רצון.',
  },
  {
    icon: <WorkspacePremiumIcon fontSize="large" color="primary" />,
    title: 'מחויבות לעמידות',
    desc: 'ריהוט שנבנה נכון ייאחז בגאון לדורות. זה הבסיס לכל מה שאנו יוצרים.',
  },
]

export default function About() {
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
            הסיפור שלנו
          </Typography>
          <Typography variant="h2" fontWeight={700} mt={1}>
            אודות א.ס. עיצובים
          </Typography>
        </Container>
      </Box>

      {/* Story */}
      <Box sx={{ py: { xs: 7, md: 11 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={7} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                מסורת אומנות שעוברת מדור לדור
              </Typography>
              <Divider
                sx={{ width: 56, borderWidth: 3, borderColor: 'primary.main', mb: 3 }}
              />
              <Typography
                variant="body1"
                color="text.secondary"
                paragraph
                lineHeight={1.9}
              >
                א.ס. עיצובים נוסדה על ידי אבי סמואל, אומן ריהוט בעל שנות ניסיון רבות,
                שגדל על ברכי אביו בסדנת נגרות קטנה. מה שהתחיל כאהבה לעץ ולבד, הפך עם
                השנים לעסק משפחתי מוביל בתחום ריהוט ההתאמה האישית.
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                paragraph
                lineHeight={1.9}
              >
                אנחנו לא מרהיטים בתים – אנחנו יוצרים חוויות. כל פריט שיוצא מהסדנה שלנו
                נושא בתוכו שעות של עבודה מדוקדקת, בחירת חומרים ודיאלוג עמוק עם הלקוח.
              </Typography>
              <Typography variant="body1" color="text.secondary" lineHeight={1.9}>
                צוות האומנים שלנו מורכב מאנשי מקצוע שאוהבים את עבודתם, עם הכשרה
                מקצועית ממיטב בתי הספר לעיצוב, לצד ניסיון מעשי עשיר שנצבר לאורך שנים.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                alt="סדנת עיצוב"
                sx={{
                  width: '100%',
                  borderRadius: 3,
                  boxShadow: '0 8px 40px rgba(0,0,0,0.14)',
                  objectFit: 'cover',
                  maxHeight: 480,
                  display: 'block',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Values */}
      <Box sx={{ py: { xs: 7, md: 11 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={7}>
            הערכים שמנחים אותנו
          </Typography>
          <Grid container spacing={4}>
            {values.map((v) => (
              <Grid item xs={12} md={4} key={v.title}>
                <Stack
                  spacing={2}
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    height: '100%',
                    textAlign: 'center',
                    alignItems: 'center',
                  }}
                >
                  {v.icon}
                  <Typography variant="h6" fontWeight={600}>
                    {v.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.8}>
                    {v.desc}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Timeline */}
      <Box sx={{ py: { xs: 7, md: 11 } }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={7}>
            ציר הזמן שלנו
          </Typography>
          <Stack spacing={2.5}>
            {milestones.map((m, i) => (
              <Paper
                key={i}
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight={700}
                  color="primary"
                  sx={{ minWidth: 72, flexShrink: 0 }}
                >
                  {m.year}
                </Typography>
                <Divider orientation="vertical" flexItem />
                <Typography variant="body1" lineHeight={1.6}>
                  {m.text}
                </Typography>
              </Paper>
            ))}
          </Stack>
        </Container>
      </Box>
    </Box>
  )
}
