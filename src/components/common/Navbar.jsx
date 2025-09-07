import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  InputBase,
  Paper,
  Tooltip,
  useTheme,
  useMediaQuery,
  Fade,
  ListItemButton
} from '@mui/material';
import {
  School,
  Menu as MenuIcon,
  Search,
  Notifications,
  AccountCircle,
  BookmarkBorder,
  Settings,
  Logout,
  Login,
  PersonAdd,
  Home,
  LibraryBooks,
  VideoLibrary,
  Assignment,
  Person,
  Help,
  Close,
  DarkMode,
  LightMode
} from '@mui/icons-material';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Estados
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [notificationsAnchor, setNotificationsAnchor] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Simular estado de autenticación (en producción vendría del AuthContext)
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Cambiar a false para ver estado no autenticado
  const [user, setUser] = useState({
    name: 'María González',
    email: 'maria@example.com',
    avatar: 'MG',
    notifications: 3
  });

  // Elementos de navegación
  const navigationItems = [
    { label: 'Inicio', path: '/', icon: <Home /> },
    { label: 'Cursos', path: '/courses', icon: <LibraryBooks /> },
    ...(isAuthenticated ? [
      { label: 'Mis Materiales', path: '/materials', icon: <VideoLibrary /> },
      { label: 'Tareas', path: '/assignments', icon: <Assignment /> }
    ] : [])
  ];

  // Notificaciones de ejemplo
  const notifications = [
    {
      id: 1,
      title: 'Nueva tarea disponible',
      description: 'Ejercicios de React Hooks',
      time: '2 min',
      unread: true
    },
    {
      id: 2,
      title: 'Curso actualizado',
      description: 'Desarrollo Web Frontend',
      time: '1 hora',
      unread: true
    },
    {
      id: 3,
      title: 'Certificado listo',
      description: 'Diseño UX/UI Completo',
      time: '3 horas',
      unread: false
    }
  ];

  // Funciones
  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleUserMenuOpen = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleNotificationsOpen = (event) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchor(null);
  };

  const handleSearch = (event) => {
    if (event.key === 'Enter') {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
      setSearchValue('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    handleUserMenuClose();
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: 'white',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo y Marca */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              sx={{ mr: 1, color: 'primary.main' }}
              onClick={() => navigate('/')}
            >
              <School sx={{ fontSize: 32 }} />
            </IconButton>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                cursor: 'pointer',
                display: { xs: 'none', sm: 'block' },
                color: 'primary.main'
              }}
              onClick={() => navigate('/')}
            >
              EduTotal
            </Typography>
          </Box>

          {/* Navegación Desktop */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {navigationItems.map((item) => (
                <Button
                  key={item.path}
                  startIcon={item.icon}
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    mx: 0.5,
                    color: isActiveRoute(item.path) ? 'primary.main' : 'text.secondary',
                    fontWeight: isActiveRoute(item.path) ? 'bold' : 'normal',
                    backgroundColor: isActiveRoute(item.path) ? 'primary.light' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'primary.light',
                      color: 'primary.main'
                    },
                    borderRadius: 2,
                    textTransform: 'none'
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Barra de Búsqueda */}
          {!isMobile && (
            <Paper
              sx={{
                display: 'flex',
                alignItems: 'center',
                width: 300,
                height: 40,
                pl: 2,
                pr: 1,
                backgroundColor: 'grey.50',
                boxShadow: 'none',
                border: '1px solid',
                borderColor: 'grey.300'
              }}
            >
              <Search sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase
                placeholder="Buscar cursos, materiales..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyPress={handleSearch}
                sx={{ flex: 1 }}
              />
            </Paper>
          )}

          {/* Acciones del Usuario */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Toggle Dark Mode */}
            <Tooltip title={darkMode ? "Modo claro" : "Modo oscuro"}>
              <IconButton
                onClick={() => setDarkMode(!darkMode)}
                sx={{ color: 'text.secondary' }}
              >
                {darkMode ? <LightMode /> : <DarkMode />}
              </IconButton>
            </Tooltip>

            {isAuthenticated ? (
              <>
                {/* Notificaciones */}
                <Tooltip title="Notificaciones">
                  <IconButton
                    onClick={handleNotificationsOpen}
                    sx={{ color: 'text.secondary' }}
                  >
                    <Badge badgeContent={user.notifications} color="error">
                      <Notifications />
                    </Badge>
                  </IconButton>
                </Tooltip>

                {/* Menu de Usuario */}
                <Tooltip title="Mi cuenta">
                  <IconButton onClick={handleUserMenuOpen}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        backgroundColor: 'primary.main',
                        fontSize: '0.9rem'
                      }}
                    >
                      {user.avatar}
                    </Avatar>
                  </IconButton>
                </Tooltip>
              </>
            ) : (
              /* Botones de autenticación */
              <>
                {!isMobile && (
                  <>
                    <Button
                      startIcon={<Login />}
                      onClick={handleLogin}
                      sx={{ textTransform: 'none' }}
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<PersonAdd />}
                      onClick={handleRegister}
                      sx={{ textTransform: 'none' }}
                    >
                      Registrarse
                    </Button>
                  </>
                )}
              </>
            )}

            {/* Menú Mobile */}
            {isMobile && (
              <IconButton
                onClick={() => setMobileMenuOpen(true)}
                sx={{ color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Menu de Usuario */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleUserMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="subtitle2" fontWeight="bold">
            {user?.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.email}
          </Typography>
        </Box>
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/profile'); }}>
          <ListItemIcon><Person /></ListItemIcon>
          Mi Perfil
        </MenuItem>
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/materials?saved=true'); }}>
          <ListItemIcon><BookmarkBorder /></ListItemIcon>
          Materiales Guardados
        </MenuItem>
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/settings'); }}>
          <ListItemIcon><Settings /></ListItemIcon>
          Configuración
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { handleUserMenuClose(); navigate('/help'); }}>
          <ListItemIcon><Help /></ListItemIcon>
          Ayuda
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon><Logout /></ListItemIcon>
          Cerrar Sesión
        </MenuItem>
      </Menu>

      {/* Menu de Notificaciones */}
      <Menu
        anchorEl={notificationsAnchor}
        open={Boolean(notificationsAnchor)}
        onClose={handleNotificationsClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          sx: { width: 320, maxHeight: 400 }
        }}
      >
        <Box sx={{ px: 2, py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6" fontWeight="bold">
            Notificaciones
          </Typography>
        </Box>
        {notifications.map((notification) => (
          <MenuItem
            key={notification.id}
            onClick={handleNotificationsClose}
            sx={{
              alignItems: 'flex-start',
              py: 1.5,
              backgroundColor: notification.unread ? 'action.hover' : 'transparent'
            }}
          >
            <Box sx={{ width: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="subtitle2" fontWeight="bold">
                  {notification.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {notification.time}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {notification.description}
              </Typography>
            </Box>
          </MenuItem>
        ))}
        <Divider />
        <MenuItem onClick={handleNotificationsClose} sx={{ justifyContent: 'center' }}>
          <Typography variant="body2" color="primary.main">
            Ver todas las notificaciones
          </Typography>
        </MenuItem>
      </Menu>

      {/* Drawer Mobile */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      >
        <Box sx={{ width: 280 }}>
          {/* Header del Drawer */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderBottom: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <School sx={{ color: 'primary.main', mr: 1 }} />
              <Typography variant="h6" fontWeight="bold" color="primary.main">
                EduPlatform
              </Typography>
            </Box>
            <IconButton onClick={() => setMobileMenuOpen(false)}>
              <Close />
            </IconButton>
          </Box>

          {/* Búsqueda Mobile */}
          <Box sx={{ p: 2 }}>
            <Paper
              sx={{
                display: 'flex',
                alignItems: 'center',
                pl: 2,
                pr: 1,
                backgroundColor: 'grey.50',
                boxShadow: 'none',
                border: '1px solid',
                borderColor: 'grey.300'
              }}
            >
              <Search sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase
                placeholder="Buscar..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyPress={handleSearch}
                sx={{ flex: 1, py: 1 }}
              />
            </Paper>
          </Box>

          <Divider />

          {/* Usuario Info (si está autenticado) */}
          {isAuthenticated && (
            <>
              <Box sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      mr: 2,
                      backgroundColor: 'primary.main'
                    }}
                  >
                    {user.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {user.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider />
            </>
          )}

          {/* Navegación */}
          <List>
            {navigationItems.map((item) => (
              <ListItemButton
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                selected={isActiveRoute(item.path)}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>

          <Divider />

          {/* Acciones adicionales */}
          <List>
            {isAuthenticated ? (
              <>
                <ListItemButton onClick={() => { handleNavigation('/profile'); }}>
                  <ListItemIcon><Person /></ListItemIcon>
                  <ListItemText primary="Mi Perfil" />
                </ListItemButton>
                <ListItemButton onClick={() => { handleNavigation('/settings'); }}>
                  <ListItemIcon><Settings /></ListItemIcon>
                  <ListItemText primary="Configuración" />
                </ListItemButton>
                <ListItemButton onClick={handleLogout}>
                  <ListItemIcon><Logout /></ListItemIcon>
                  <ListItemText primary="Cerrar Sesión" />
                </ListItemButton>
              </>
            ) : (
              <>
                <ListItemButton onClick={handleLogin}>
                  <ListItemIcon><Login /></ListItemIcon>
                  <ListItemText primary="Iniciar Sesión" />
                </ListItemButton>
                <ListItemButton onClick={handleRegister}>
                  <ListItemIcon><PersonAdd /></ListItemIcon>
                  <ListItemText primary="Registrarse" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;