import { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  useMediaQuery,
  useTheme,
  Tooltip,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import { useNavigate, useLocation } from 'react-router-dom'

interface NavbarProps {
  darkMode: boolean
  onToggleDarkMode: () => void
}

const navLinks = [
  { label: 'בית', path: '/' },
  { label: 'אודות', path: '/about' },
  { label: 'גלריה', path: '/gallery' },
  { label: 'צור קשר', path: '/contact' },
]

export default function Navbar({ darkMode, onToggleDarkMode }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigate = (path: string) => {
    navigate(path)
    setDrawerOpen(false)
  }

  return (
    <>
      <AppBar
        position="sticky"
        color="default"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64 }}>
          <Typography
            variant="h6"
            component="div"
            onClick={() => handleNavigate('/')}
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              cursor: 'pointer',
              letterSpacing: 1,
              fontSize: '1.1rem',
            }}
          >
            א.ס. עיצובים
          </Typography>

          {isMobile ? (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Tooltip title={darkMode ? 'מצב בהיר' : 'מצב כהה'}>
                <IconButton onClick={onToggleDarkMode} color="inherit">
                  {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </Tooltip>
              <IconButton onClick={() => setDrawerOpen(true)} color="inherit">
                <MenuIcon />
              </IconButton>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.path}
                  onClick={() => handleNavigate(link.path)}
                  color={location.pathname === link.path ? 'primary' : 'inherit'}
                  sx={{
                    fontWeight: location.pathname === link.path ? 700 : 400,
                    px: 2,
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <Tooltip title={darkMode ? 'מצב בהיר' : 'מצב כהה'}>
                <IconButton onClick={onToggleDarkMode} color="inherit" sx={{ mr: 1 }}>
                  {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240, pt: 2 }} role="presentation">
          <Typography
            variant="h6"
            fontWeight={700}
            color="primary"
            sx={{ px: 2, pb: 1 }}
          >
            א.ס. עיצובים
          </Typography>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.path} disablePadding>
                <ListItemButton
                  selected={location.pathname === link.path}
                  onClick={() => handleNavigate(link.path)}
                >
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      fontWeight: location.pathname === link.path ? 700 : 400,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}
