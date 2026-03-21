import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

interface ProductCardProps {
  title: string
  description: string
  imageUrl: string
  category: string
}

export default function ProductCard({
  title,
  description,
  imageUrl,
  category,
}: ProductCardProps) {
  const navigate = useNavigate()

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 12px 36px rgba(0,0,0,0.14)',
        },
      }}
    >
      <CardMedia
        component="img"
        height={240}
        image={imageUrl}
        alt={title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Chip
          label={category}
          size="small"
          color="primary"
          variant="outlined"
          sx={{ mb: 1.5 }}
        />
        <Typography variant="h6" gutterBottom fontWeight={600}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
          {description}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2.5 }}>
        <Button
          variant="contained"
          color="primary"
          size="small"
          fullWidth
          onClick={() => navigate('/contact')}
        >
          לפרטים ויצירת קשר
        </Button>
      </CardActions>
    </Card>
  )
}
