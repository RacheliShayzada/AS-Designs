import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Chip,
  Stack,
  Modal,
  IconButton,
  Fade,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

type Category = 'הכל' | 'ספות' | 'כורסאות' | 'רהיטי נוי'

const categories: Category[] = ['הכל', 'ספות', 'כורסאות', 'רהיטי נוי']

const galleryItems = [
  {
    id: 1,
    title: 'ספת מלכה',
    category: 'ספות',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80',
  },
  {
    id: 2,
    title: 'כורסת לופט',
    category: 'כורסאות',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80',
  },
  {
    id: 3,
    title: 'מזנון שיש',
    category: 'רהיטי נוי',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=700&q=80',
  },
  {
    id: 4,
    title: 'ספת פינה L',
    category: 'ספות',
    image: 'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=700&q=80',
  },
  {
    id: 5,
    title: 'כורסת הרפיה',
    category: 'כורסאות',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=700&q=80',
  },
  {
    id: 6,
    title: 'ספת עור קלאסית',
    category: 'ספות',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=700&q=80',
  },
  {
    id: 7,
    title: 'כורסת קריאה',
    category: 'כורסאות',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&q=80',
  },
  {
    id: 8,
    title: 'שידת נוי עץ',
    category: 'רהיטי נוי',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=700&q=80',
  },
  {
    id: 9,
    title: 'ספת בוהו שיק',
    category: 'ספות',
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=700&q=80',
  },
]

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('הכל')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const filtered =
    activeCategory === 'הכל'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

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
            העבודות שלנו
          </Typography>
          <Typography variant="h2" fontWeight={700} mt={1}>
            גלריית מוצרים
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.82, mt: 2, fontSize: '1.05rem' }}>
            כל פריט הוא יצירת אומנות – בחרו את הסגנון שמדבר אליכם
          </Typography>
        </Container>
      </Box>

      {/* Gallery Section */}
      <Box sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="lg">
          {/* Category Filters */}
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            mb={6}
            flexWrap="wrap"
            useFlexGap
            gap={1}
          >
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                onClick={() => setActiveCategory(cat)}
                color={activeCategory === cat ? 'primary' : 'default'}
                variant={activeCategory === cat ? 'filled' : 'outlined'}
                sx={{
                  cursor: 'pointer',
                  fontWeight: activeCategory === cat ? 700 : 400,
                  fontSize: '0.9rem',
                  py: 2.5,
                }}
              />
            ))}
          </Stack>

          {/* Image Grid */}
          <Grid container spacing={2.5}>
            {filtered.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Box
                  onClick={() => setSelectedImage(item.image)}
                  sx={{
                    borderRadius: 2,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    position: 'relative',
                    '&:hover .overlay': { opacity: 1 },
                    '&:hover img': { transform: 'scale(1.05)' },
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.title}
                    sx={{
                      width: '100%',
                      height: { xs: 240, md: 280 },
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.35s ease',
                    }}
                  />
                  <Box
                    className="overlay"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      bgcolor: 'rgba(42,31,18,0.65)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      display: 'flex',
                      alignItems: 'flex-end',
                      p: 2.5,
                    }}
                  >
                    <Box>
                      <Typography variant="h6" color="white" fontWeight={600} mb={0.5}>
                        {item.title}
                      </Typography>
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{ bgcolor: 'primary.main', color: 'white' }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Lightbox */}
      <Modal
        open={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        closeAfterTransition
      >
        <Fade in={!!selectedImage}>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: 'rgba(0,0,0,0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 2,
            }}
            onClick={() => setSelectedImage(null)}
          >
            <IconButton
              onClick={() => setSelectedImage(null)}
              sx={{
                position: 'absolute',
                top: 16,
                left: 16,
                color: 'white',
                bgcolor: 'rgba(255,255,255,0.1)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' },
              }}
            >
              <CloseIcon />
            </IconButton>
            {selectedImage && (
              <Box
                component="img"
                src={selectedImage}
                onClick={(e) => e.stopPropagation()}
                sx={{
                  maxWidth: '90vw',
                  maxHeight: '88vh',
                  borderRadius: 2,
                  objectFit: 'contain',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
                }}
              />
            )}
          </Box>
        </Fade>
      </Modal>
    </Box>
  )
}
