import { Box, Container, Typography, Grid, Button, Stack, Divider } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import Hero from '../../components/Hero/Hero'
import ProductCard from '../../components/ProductCard/ProductCard'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'
import HandymanIcon from '@mui/icons-material/Handyman'
import PaletteIcon from '@mui/icons-material/Palette'
import StarIcon from '@mui/icons-material/Star'

const featuredProducts = [
  {
    title: 'ספת אל-טייר',
    description:
      'ספה תלת-מושבית מרופדת בבד וולוט איטלקי, עם כריות נוחות ומסגרת עץ מלא עמיד.',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    category: 'ספות',
  },
  {
    title: 'כורסת ריגל',
    description:
      'כורסת יחיד בעיצוב אורגני, מרופדת עור טבעי עם רגלי עץ אלון מלא.',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    category: 'כורסאות',
  },
  {
    title: 'שידת נוי אמיר',
    description:
      'שידת נוי מעץ אגוז מלא עם חריטות יד עדינות וגימור לכה מט מדהים.',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&q=80',
    category: 'רהיטי נוי',
  },
]

const features = [
  {
    icon: <HandymanIcon fontSize="large" color="primary" />,
    title: 'אומנות ידנית',
    desc: 'כל פריט מיוצר בעבודת יד על ידי אומנים מנוסים עם עשרות שנות ניסיון.',
  },
  {
    icon: <PaletteIcon fontSize="large" color="primary" />,
    title: 'עיצוב מותאם אישית',
    desc: 'גמישות מלאה בבחירת בד, צבע, גודל וסגנון – הכל בדיוק כפי שרציתם.',
  },
  {
    icon: <StarIcon fontSize="large" color="primary" />,
    title: 'חומרים מהמעלה הראשונה',
    desc: 'ספקי חומרי גלם מובחרים בלבד, להבטחת עמידות ויופי לאורך שנים רבות.',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <Box>
      <Hero />

      {/* Features */}
      <Box sx={{ py: { xs: 7, md: 11 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={1}>
            למה לבחור בנו?
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            mb={7}
          >
            אנו מאמינים שריהוט הוא הרבה יותר מאובייקט – הוא ביטוי של אופי ורוח
          </Typography>
          <Grid container spacing={4}>
            {features.map((f) => (
              <Grid item xs={12} md={4} key={f.title}>
                <Stack
                  alignItems="center"
                  textAlign="center"
                  spacing={2}
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    bgcolor: 'background.paper',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    height: '100%',
                  }}
                >
                  {f.icon}
                  <Typography variant="h6" fontWeight={600}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                    {f.desc}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Divider />

      {/* Featured Products */}
      <Box sx={{ py: { xs: 7, md: 11 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={1}>
            מוצרים נבחרים
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            mb={7}
          >
            טעימה מהאוסף שלנו – כל פריט נוצר עם אהבה ומקצועיות
          </Typography>
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.title}>
                <ProductCard {...product} />
              </Grid>
            ))}
          </Grid>
          <Box textAlign="center" mt={6}>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate('/gallery')}
            >
              לכל הגלריה
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Quote / CTA */}
      <Box
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: 'secondary.main',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <FormatQuoteIcon sx={{ fontSize: 52, opacity: 0.4, mb: 2 }} />
          <Typography
            variant="h5"
            fontWeight={400}
            fontStyle="italic"
            lineHeight={1.9}
            mb={4}
          >
            "הבית שלך הוא הסיפור שלך – בואו נעצב אותו יחד"
          </Typography>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/contact')}
            sx={{
              borderColor: 'rgba(255,255,255,0.7)',
              color: 'white',
              '&:hover': {
                borderColor: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            קבע פגישת ייעוץ חינם
          </Button>
        </Container>
      </Box>
    </Box>
  )
}
