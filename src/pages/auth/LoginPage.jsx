import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Divider,
  Alert,
  IconButton,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Grid,
  useTheme,
  useMediaQuery,
  Fade,
  CircularProgress
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  School,
  Google,
  Facebook,
  GitHub,
  ArrowBack
} from '@mui/icons-material';

const LoginPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Estados del formulario
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  // Manejo de cambios en el formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error específico del campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validación del formulario
  const validateForm = () => {
    const newErrors = {};

    // Validar email
    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejo del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simular llamada a la API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simular diferentes respuestas
      if (formData.email === 'demo@example.com' && formData.password === 'demo123') {
        // Login exitoso
        console.log('Login successful:', formData);
        
        // Aquí iría la lógica de autenticación real
        // localStorage.setItem('token', 'fake-jwt-token');
        // localStorage.setItem('user', JSON.stringify({ email: formData.email }));
        
        navigate('/');
      } else {
        // Login fallido
        setError('Credenciales incorrectas. Intenta con demo@example.com / demo123');
      }
    } catch (err) {
      setError('Error del servidor. Por favor, intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  // Login con redes sociales
  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    setError('');
    // Aquí iría la integración con OAuth
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        py: 4
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={0} sx={{ minHeight: '80vh' }}>
          {/* Panel Izquierdo - Información */}
          {!isMobile && (
            <Grid item md={6}>
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white',
                  p: 6
                }}
              >
                <Fade in timeout={1000}>
                  <Box sx={{ textAlign: 'center' }}>
                    <School sx={{ fontSize: 80, mb: 3 }} />
                    <Typography variant="h3" fontWeight="bold" gutterBottom>
                      Bienvenido de vuelta
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                      Continúa tu viaje de aprendizaje donde lo dejaste
                    </Typography>
                    
                    {/* Características */}
                    <Box sx={{ textAlign: 'left', maxWidth: 400 }}>
                      {[
                        'Acceso a todos tus cursos',
                        'Progreso sincronizado',
                        'Materiales descargables',
                        'Soporte 24/7'
                      ].map((feature, index) => (
                        <Box
                          key={index}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            mb: 2,
                            opacity: 0.9
                          }}
                        >
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              backgroundColor: 'white',
                              mr: 2
                            }}
                          />
                          <Typography variant="body1">{feature}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Fade>
              </Box>
            </Grid>
          )}

          {/* Panel Derecho - Formulario */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2
              }}
            >
              <Paper
                elevation={10}
                sx={{
                  p: { xs: 3, sm: 4 },
                  borderRadius: 3,
                  width: '100%',
                  maxWidth: 400,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  {isMobile && (
                    <School sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                  )}
                  <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Iniciar Sesión
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ingresa tus credenciales para acceder a tu cuenta
                  </Typography>
                </Box>

                {/* Error Alert */}
                {error && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                  </Alert>
                )}

                {/* Demo Credentials Info */}
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography variant="body2">
                    <strong>Demo:</strong> demo@example.com / demo123
                  </Typography>
                </Alert>

                {/* Formulario */}
                <Box component="form" onSubmit={handleSubmit}>
                  {/* Email */}
                  <TextField
                    fullWidth
                    name="email"
                    type="email"
                    label="Correo Electrónico"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                    autoComplete="email"
                    autoFocus
                  />

                  {/* Password */}
                  <TextField
                    fullWidth
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    label="Contraseña"
                    value={formData.password}
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={errors.password}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 3 }}
                    autoComplete="current-password"
                  />

                  {/* Remember Me & Forgot Password */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 3
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          color="primary"
                        />
                      }
                      label="Recordarme"
                    />
                    <Link
                      component={RouterLink}
                      to="/forgot-password"
                      sx={{ textDecoration: 'none' }}
                    >
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </Box>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{
                      mb: 3,
                      py: 1.5,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2,
                      textTransform: 'none'
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'Iniciar Sesión'
                    )}
                  </Button>

                  {/* Divider */}
                  <Divider sx={{ mb: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                      O continúa con
                    </Typography>
                  </Divider>

                  {/* Social Login Buttons */}
                  <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Google />}
                      onClick={() => handleSocialLogin('google')}
                      sx={{
                        borderColor: '#db4437',
                        color: '#db4437',
                        '&:hover': {
                          borderColor: '#db4437',
                          backgroundColor: 'rgba(219, 68, 55, 0.1)'
                        }
                      }}
                    >
                      Google
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Facebook />}
                      onClick={() => handleSocialLogin('facebook')}
                      sx={{
                        borderColor: '#3b5998',
                        color: '#3b5998',
                        '&:hover': {
                          borderColor: '#3b5998',
                          backgroundColor: 'rgba(59, 89, 152, 0.1)'
                        }
                      }}
                    >
                      Facebook
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<GitHub />}
                      onClick={() => handleSocialLogin('github')}
                      sx={{
                        borderColor: '#333',
                        color: '#333',
                        '&:hover': {
                          borderColor: '#333',
                          backgroundColor: 'rgba(51, 51, 51, 0.1)'
                        }
                      }}
                    >
                      GitHub
                    </Button>
                  </Box>

                  {/* Register Link */}
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      ¿No tienes una cuenta?{' '}
                      <Link
                        component={RouterLink}
                        to="/register"
                        sx={{ fontWeight: 'bold', textDecoration: 'none' }}
                      >
                        Regístrate gratis
                      </Link>
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Box>
          </Grid>
        </Grid>

        {/* Back to Home */}
        <Box
          sx={{
            position: 'absolute',
            top: 20,
            left: 20
          }}
        >
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            sx={{
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            Volver al inicio
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default LoginPage;