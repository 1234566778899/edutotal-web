import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Chip,
  Paper,
  IconButton,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  School,
  VideoLibrary,
  PictureAsPdf,
  Quiz,
  People,
  TrendingUp,
  PlayCircleOutline,
//   BookOpen,
  Assignment,
  Star,
  ArrowForward
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

const HomePage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Datos de ejemplo para cursos destacados
  const featuredCourses = [
    {
      id: 1,
      title: 'Desarrollo Web Frontend',
      description: 'Aprende React, JavaScript y CSS moderno para crear interfaces increíbles.',
      instructor: 'María González',
      students: 245,
      rating: 4.8,
      materials: 24,
      duration: '12 semanas',
      image: '/api/placeholder/300/200',
      category: 'Programación'
    },
    {
      id: 2,
      title: 'Diseño UX/UI',
      description: 'Domina los principios del diseño de experiencia de usuario.',
      instructor: 'Carlos Ruiz',
      students: 189,
      rating: 4.9,
      materials: 18,
      duration: '8 semanas',
      image: '/api/placeholder/300/200',
      category: 'Diseño'
    },
    {
      id: 3,
      title: 'Data Science con Python',
      description: 'Análisis de datos, machine learning y visualización.',
      instructor: 'Ana López',
      students: 312,
      rating: 4.7,
      materials: 30,
      duration: '16 semanas',
      image: '/api/placeholder/300/200',
      category: 'Data Science'
    }
  ];

  const features = [
    {
      icon: <VideoLibrary sx={{ fontSize: 40 }} />,
      title: 'Videos HD',
      description: 'Contenido de alta calidad con resolución 4K'
    },
    {
      icon: <PictureAsPdf sx={{ fontSize: 40 }} />,
      title: 'Materiales PDF',
      description: 'Documentos descargables y guías de estudio'
    },
    {
      icon: <Quiz sx={{ fontSize: 40 }} />,
      title: 'Evaluaciones',
      description: 'Quizzes interactivos para medir tu progreso'
    },
    {
      icon: <People sx={{ fontSize: 40 }} />,
      title: 'Comunidad',
      description: 'Conecta con otros estudiantes y profesores'
    }
  ];

  const stats = [
    { number: '50+', label: 'Cursos Disponibles' },
    { number: '2,500+', label: 'Estudiantes Activos' },
    { number: '95%', label: 'Tasa de Satisfacción' },
    { number: '24/7', label: 'Soporte' }
  ];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
     <Navbar/>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant={isMobile ? "h3" : "h2"}
                component="h1"
                fontWeight="bold"
                gutterBottom
              >
                Aprende Sin Límites
              </Typography>
              <Typography
                variant="h5"
                sx={{ mb: 3, opacity: 0.9, lineHeight: 1.4 }}
              >
                Accede a miles de materiales educativos, videos en alta definición 
                y recursos de aprendizaje diseñados para tu éxito académico.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    '&:hover': { backgroundColor: 'grey.100' },
                    px: 4,
                    py: 1.5
                  }}
                  startIcon={<School />}
                  onClick={() => navigate('/courses')}
                >
                  Ver Cursos
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    '&:hover': { borderColor: 'grey.200', backgroundColor: 'rgba(255,255,255,0.1)' },
                    px: 4,
                    py: 1.5
                  }}
                  startIcon={<PlayCircleOutline />}
                >
                  Ver Demo
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%'
                }}
              >
                <Paper
                  elevation={10}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(10px)',
                    maxWidth: 400,
                    width: '100%'
                  }}
                >
                  <Box sx={{ textAlign: 'center', color: 'text.primary' }}>
                    <School sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      Plataforma Estudiantil
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tu portal de aprendizaje personalizado
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 6, backgroundColor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h3"
                    fontWeight="bold"
                    color="primary.main"
                    gutterBottom
                  >
                    {stat.number}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8, backgroundColor: '#f9f9f9' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            component="h2"
            textAlign="center"
            fontWeight="bold"
            gutterBottom
            sx={{ mb: 6 }}
          >
            ¿Por qué elegir nuestra plataforma?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: theme.shadows[8]
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ color: 'primary.main', mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Featured Courses Section */}
      <Box sx={{ py: 8, backgroundColor: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6 }}>
            <Typography variant="h4" component="h2" fontWeight="bold">
              Cursos Destacados
            </Typography>
            <Button
              endIcon={<ArrowForward />}
              onClick={() => navigate('/courses')}
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              Ver todos los cursos
            </Button>
          </Box>
          <Grid container spacing={4}>
            {featuredCourses.map((course) => (
              <Grid item xs={12} md={4} key={course.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: theme.shadows[8]
                    }
                  }}
                >
                  <Box
                    sx={{
                      height: 200,
                      backgroundColor: 'grey.200',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}
                  >
                    {/* <BookOpen sx={{ fontSize: 60, color: 'grey.400' }} /> */}
                    <Chip
                      label={course.category}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        backgroundColor: 'primary.main',
                        color: 'white'
                      }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {course.description}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar sx={{ width: 32, height: 32, mr: 1, backgroundColor: 'secondary.main' }}>
                        {course.instructor.charAt(0)}
                      </Avatar>
                      <Typography variant="body2" color="text.secondary">
                        {course.instructor}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Star sx={{ fontSize: 16, color: 'warning.main', mr: 0.5 }} />
                        <Typography variant="body2">
                          {course.rating}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {course.students} estudiantes
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">
                        {course.materials} materiales
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {course.duration}
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions sx={{ p: 3, pt: 0 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<School />}
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      Ver Curso
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          {/* Mobile button */}
          <Box sx={{ textAlign: 'center', mt: 4, display: { xs: 'block', sm: 'none' } }}>
            <Button
              variant="outlined"
              endIcon={<ArrowForward />}
              onClick={() => navigate('/courses')}
            >
              Ver todos los cursos
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)',
          color: 'white',
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            ¿Listo para comenzar tu aprendizaje?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Únete a miles de estudiantes que ya están transformando su futuro
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'white',
                color: 'primary.main',
                '&:hover': { backgroundColor: 'grey.100' },
                px: 4
              }}
              onClick={() => navigate('/register')}
            >
              Crear Cuenta Gratis
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                '&:hover': { borderColor: 'grey.200', backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
              onClick={() => navigate('/login')}
            >
              Iniciar Sesión
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;