import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Rating,
  LinearProgress,
  IconButton,
  Tooltip,
  Tab,
  Tabs,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Breadcrumbs,
  Link,
  Skeleton,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  PlayCircleOutline,
  PictureAsPdf,
  Assignment,
  CheckCircle,
  Lock,
  People,
  AccessTime,
  Star,
  BookmarkBorder,
  Bookmark,
  Share,
  ExpandMore,
  NavigateNext,
  School,
  VideoLibrary,
  Language,
//   Certificate,
  Update,
  Person,
  Reviews,
  QuestionAnswer,
  Download,
  Preview
} from '@mui/icons-material';

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Estados
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const [enrollmentDialog, setEnrollmentDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [previewContent, setPreviewContent] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [expandedSection, setExpandedSection] = useState('curriculum');

  // Datos de ejemplo del curso
  const mockCourse = {
    id: parseInt(courseId) || 1,
    title: 'Desarrollo Web Frontend con React',
    subtitle: 'Crea aplicaciones web modernas y responsivas con React, JavaScript ES6+ y las mejores prácticas',
    description: 'Este curso completo te llevará desde los fundamentos hasta técnicas avanzadas de desarrollo frontend. Aprenderás a crear aplicaciones web modernas, escalables y performantes usando React y su ecosistema.',
    longDescription: `En este curso intensivo de desarrollo web frontend, dominarás las tecnologías más demandadas del mercado actual. 

Comenzaremos con los fundamentos sólidos de JavaScript ES6+, HTML5 semántico y CSS3 moderno, para luego sumergirnos en el ecosistema de React. Aprenderás desde componentes básicos hasta patrones avanzados como hooks personalizados, context API y gestión de estado.

El curso incluye proyectos prácticos que podrás agregar a tu portafolio profesional, desde una aplicación de tareas hasta un e-commerce completo. También cubriremos testing, deployment y mejores prácticas de la industria.`,
    instructor: {
      name: 'María González',
      title: 'Senior Frontend Developer',
      avatar: 'MG',
      bio: 'Desarrolladora con 8+ años de experiencia en empresas tecnológicas. Ex-Google, especialista en React y arquitectura frontend.',
      students: 15420,
      courses: 12,
      rating: 4.9
    },
    category: 'Programación',
    level: 'Intermedio',
    duration: 12,
    students: 2456,
    rating: 4.8,
    reviewsCount: 342,
    price: 89.99,
    originalPrice: 149.99,
    discount: 40,
    language: 'Español',
    lastUpdated: '2024-08-15',
    isEnrolled: false,
    progress: 0,
    certificate: true,
    lifetime: true,
    mobile: true,
    downloadable: true,
    thumbnail: '/api/placeholder/800/450',
    previewVideo: '/api/placeholder/video',
    tags: ['React', 'JavaScript', 'CSS', 'HTML', 'Hooks', 'Redux'],
    requirements: [
      'Conocimientos básicos de HTML y CSS',
      'Familiaridad con JavaScript (variables, funciones, arrays)',
      'Computadora con acceso a internet',
      'Editor de código (recomendamos VS Code)'
    ],
    objectives: [
      'Dominar React y su ecosistema completo',
      'Crear aplicaciones web modernas y responsivas',
      'Implementar patrones de diseño avanzados',
      'Gestionar estado de aplicaciones complejas',
      'Aplicar mejores prácticas de testing',
      'Deployar aplicaciones en producción',
      'Optimizar performance y SEO',
      'Construir un portafolio profesional'
    ],
    curriculum: [
      {
        id: 1,
        title: 'Fundamentos de JavaScript ES6+',
        lessons: 8,
        duration: '2h 30m',
        materials: [
          { id: 1, title: 'Introducción al curso', type: 'video', duration: '10:30', preview: true, completed: false },
          { id: 2, title: 'Variables y tipos de datos', type: 'video', duration: '15:45', preview: false, completed: false },
          { id: 3, title: 'Funciones y arrow functions', type: 'video', duration: '20:15', preview: false, completed: false },
          { id: 4, title: 'Destructuring y spread operator', type: 'video', duration: '18:30', preview: false, completed: false },
          { id: 5, title: 'Módulos ES6', type: 'video', duration: '12:20', preview: false, completed: false },
          { id: 6, title: 'Guía de referencia ES6', type: 'pdf', pages: 15, preview: true, completed: false },
          { id: 7, title: 'Ejercicios prácticos', type: 'assignment', questions: 10, preview: false, completed: false },
          { id: 8, title: 'Proyecto: Calculadora avanzada', type: 'assignment', questions: 1, preview: false, completed: false }
        ]
      },
      {
        id: 2,
        title: 'Introducción a React',
        lessons: 12,
        duration: '4h 15m',
        materials: [
          { id: 9, title: 'Qué es React y por qué usarlo', type: 'video', duration: '25:30', preview: true, completed: false },
          { id: 10, title: 'Create React App y configuración', type: 'video', duration: '18:45', preview: false, completed: false },
          { id: 11, title: 'JSX y componentes básicos', type: 'video', duration: '22:15', preview: false, completed: false },
          { id: 12, title: 'Props y comunicación entre componentes', type: 'video', duration: '28:30', preview: false, completed: false },
          { id: 13, title: 'Estado y useState Hook', type: 'video', duration: '32:20', preview: false, completed: false },
          { id: 14, title: 'Manejo de eventos', type: 'video', duration: '19:15', preview: false, completed: false },
          { id: 15, title: 'Renderizado condicional y listas', type: 'video', duration: '26:45', preview: false, completed: false },
          { id: 16, title: 'Guía de componentes React', type: 'pdf', pages: 25, preview: false, completed: false },
          { id: 17, title: 'Ejercicios: Componentes básicos', type: 'assignment', questions: 8, preview: false, completed: false },
          { id: 18, title: 'Proyecto: Lista de tareas', type: 'assignment', questions: 1, preview: false, completed: false }
        ]
      },
      {
        id: 3,
        title: 'Hooks Avanzados y Gestión de Estado',
        lessons: 10,
        duration: '3h 45m',
        materials: [
          { id: 19, title: 'useEffect y ciclo de vida', type: 'video', duration: '35:30', preview: false, completed: false },
          { id: 20, title: 'useContext para estado global', type: 'video', duration: '28:45', preview: false, completed: false },
          { id: 21, title: 'useReducer para estado complejo', type: 'video', duration: '32:15', preview: false, completed: false },
          { id: 22, title: 'Custom hooks', type: 'video', duration: '25:30', preview: false, completed: false },
          { id: 23, title: 'Optimización con useMemo y useCallback', type: 'video', duration: '22:20', preview: false, completed: false },
          { id: 24, title: 'Patrones avanzados con hooks', type: 'pdf', pages: 18, preview: false, completed: false },
          { id: 25, title: 'Ejercicios: Hooks avanzados', type: 'assignment', questions: 12, preview: false, completed: false },
          { id: 26, title: 'Proyecto: Dashboard interactivo', type: 'assignment', questions: 1, preview: false, completed: false }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        user: 'Carlos Mendoza',
        avatar: 'CM',
        rating: 5,
        date: '2024-08-10',
        comment: 'Excelente curso! La explicación de María es muy clara y los proyectos son muy prácticos. Recomendado 100%.',
        helpful: 24
      },
      {
        id: 2,
        user: 'Ana Rodríguez',
        avatar: 'AR',
        rating: 5,
        date: '2024-08-08',
        comment: 'El mejor curso de React que he tomado. El contenido está muy actualizado y los ejercicios son desafiantes.',
        helpful: 18
      },
      {
        id: 3,
        user: 'Luis García',
        avatar: 'LG',
        rating: 4,
        date: '2024-08-05',
        comment: 'Muy buen curso, aunque me hubiera gustado más contenido sobre testing. Pero en general está muy completo.',
        helpful: 12
      }
    ]
  };

  // Simular carga de datos
  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCourse(mockCourse);
      setLoading(false);
    };
    loadCourse();
  }, [courseId]);

  const handleEnroll = () => {
   navigate('/materials/1')
  };

  const confirmEnroll = () => {
    console.log('Enrolling in course:', courseId);
    setCourse(prev => ({ ...prev, isEnrolled: true }));
    setEnrollmentDialog(false);
  };

  const handlePreview = (material) => {
    setPreviewContent(material);
    setPreviewDialog(true);
  };

  const toggleSave = () => {
    setIsSaved(!isSaved);
  };

  const renderMaterialIcon = (type) => {
    switch (type) {
      case 'video':
        return <VideoLibrary color="primary" />;
      case 'pdf':
        return <PictureAsPdf color="error" />;
      case 'assignment':
        return <Assignment color="warning" />;
      default:
        return <School />;
    }
  };

  const renderMaterialInfo = (material) => {
    switch (material.type) {
      case 'video':
        return material.duration || '';
      case 'pdf':
        return `${material.pages || 0} páginas`;
      case 'assignment':
        return `${material.questions || 0} ejercicios`;
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Skeleton variant="rectangular" height={400} sx={{ mb: 2 }} />
            <Skeleton variant="text" height={40} />
            <Skeleton variant="text" height={20} />
            <Skeleton variant="text" height={20} />
          </Grid>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" height={300} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <School sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Curso no encontrado
        </Typography>
        <Button variant="outlined" onClick={() => navigate('/courses')}>
          Volver a cursos
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Breadcrumbs */}
      <Container maxWidth="lg" sx={{ pt: 2 }}>
        <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
          <Link color="inherit" href="/" onClick={() => navigate('/')}>
            Inicio
          </Link>
          <Link color="inherit" href="/courses" onClick={() => navigate('/courses')}>
            Cursos
          </Link>
          <Link color="inherit" href="#" onClick={() => navigate(`/category/${course.category}`)}>
            {course.category}
          </Link>
          <Typography color="text.primary">{course.title}</Typography>
        </Breadcrumbs>
      </Container>

      {/* Hero Section */}
      <Box sx={{ backgroundColor: 'primary.dark', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Box sx={{ mb: 2 }}>
                <Chip label={course.category} size="small" sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', mr: 1 }} />
                <Chip label={course.level} size="small" sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }} />
              </Box>
              <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold" gutterBottom>
                {course.title}
              </Typography>
              <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
                {course.subtitle}
              </Typography>
              
              {/* Course Stats */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Rating value={course.rating} precision={0.1} size="small" readOnly />
                  <Typography sx={{ ml: 1 }}>
                    {course.rating} ({course.reviewsCount} reseñas)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <People sx={{ mr: 0.5 }} />
                  <Typography>{course.students.toLocaleString()} estudiantes</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <AccessTime sx={{ mr: 0.5 }} />
                  <Typography>{course.duration} semanas</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Language sx={{ mr: 0.5 }} />
                  <Typography>{course.language}</Typography>
                </Box>
              </Box>

              {/* Instructor */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ width: 48, height: 48, mr: 2, backgroundColor: 'secondary.main' }}>
                  {course.instructor.avatar}
                </Avatar>
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    {course.instructor.name}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {course.instructor.title}
                  </Typography>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{ backgroundColor: 'white', color: 'primary.main', '&:hover': { backgroundColor: 'grey.100' } }}
                  startIcon={<PlayCircleOutline />}
                  onClick={() => handlePreview(course.curriculum[0].materials[0])}
                >
                  Vista Previa
                </Button>
                <Tooltip title={isSaved ? "Quitar de guardados" : "Guardar curso"}>
                  <IconButton
                    onClick={toggleSave}
                    sx={{ color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
                  >
                    {isSaved ? <Bookmark /> : <BookmarkBorder />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="Compartir curso">
                  <IconButton sx={{ color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>
                    <Share />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>

            {/* Video Preview */}
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  position: 'relative',
                  height: 250,
                  backgroundColor: 'grey.900',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  overflow: 'hidden'
                }}
                onClick={() => handlePreview(course.curriculum[0].materials[0])}
              >
                <PlayCircleOutline sx={{ fontSize: 64, color: 'white' }} />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white',
                    p: 2
                  }}
                >
                  <Typography variant="body2">Vista previa del curso</Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Course Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ mb: 3 }}>
              <Tabs
                value={selectedTab}
                onChange={(e, newValue) => setSelectedTab(newValue)}
                variant="scrollable"
                scrollButtons="auto"
              >
                <Tab label="Descripción" />
                <Tab label="Contenido" />
                <Tab label="Instructor" />
                <Tab label="Reseñas" />
              </Tabs>

              <Box sx={{ p: 3 }}>
                {/* Description Tab */}
                {selectedTab === 0 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Acerca de este curso
                    </Typography>
                    <Typography paragraph sx={{ whiteSpace: 'pre-line' }}>
                      {course.longDescription}
                    </Typography>

                    <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
                      Lo que aprenderás
                    </Typography>
                    <Grid container spacing={2}>
                      {course.objectives.map((objective, index) => (
                        <Grid item xs={12} md={6} key={index}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                            <CheckCircle color="success" sx={{ mr: 1, mt: 0.5, fontSize: 20 }} />
                            <Typography variant="body2">{objective}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>

                    <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
                      Requisitos
                    </Typography>
                    <List dense>
                      {course.requirements.map((requirement, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckCircle color="primary" sx={{ fontSize: 20 }} />
                          </ListItemIcon>
                          <ListItemText primary={requirement} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}

                {/* Curriculum Tab */}
                {selectedTab === 1 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Contenido del curso
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {course.curriculum.length} secciones • {course.curriculum.reduce((acc, section) => acc + section.lessons, 0)} lecciones
                    </Typography>

                    {course.curriculum.map((section) => (
                      <Accordion 
                        key={section.id}
                        expanded={expandedSection === `section-${section.id}`}
                        onChange={(e, isExpanded) => setExpandedSection(isExpanded ? `section-${section.id}` : false)}
                      >
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Box sx={{ width: '100%' }}>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {section.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {section.lessons} lecciones • {section.duration}
                            </Typography>
                          </Box>
                        </AccordionSummary>
                        <AccordionDetails>
                          <List dense>
                            {section.materials.map((material) => (
                              <ListItem
                                key={material.id}
                                sx={{
                                  border: '1px solid',
                                  borderColor: 'divider',
                                  borderRadius: 1,
                                  mb: 1,
                                  backgroundColor: material.completed ? 'success.light' : 'transparent'
                                }}
                              >
                                <ListItemIcon>
                                  {renderMaterialIcon(material.type)}
                                </ListItemIcon>
                                <ListItemText
                                  primary={
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                      <Typography variant="body2">
                                        {material.title}
                                      </Typography>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {material.preview && (
                                          <Button
                                            size="small"
                                            startIcon={<Preview />}
                                            onClick={() => handlePreview(material)}
                                          >
                                            Vista Previa
                                          </Button>
                                        )}
                                        {!course.isEnrolled && !material.preview && (
                                          <Lock sx={{ fontSize: 16, color: 'text.secondary' }} />
                                        )}
                                        {material.completed && (
                                          <CheckCircle color="success" sx={{ fontSize: 16 }} />
                                        )}
                                      </Box>
                                    </Box>
                                  }
                                  secondary={renderMaterialInfo(material)}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Box>
                )}

                {/* Instructor Tab */}
                {selectedTab === 2 && (
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Avatar sx={{ width: 80, height: 80, mr: 3, backgroundColor: 'secondary.main' }}>
                        {course.instructor.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight="bold">
                          {course.instructor.name}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" gutterBottom>
                          {course.instructor.title}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Star color="warning" sx={{ mr: 0.5 }} />
                            <Typography variant="body2">{course.instructor.rating}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <People sx={{ mr: 0.5, fontSize: 20 }} />
                            <Typography variant="body2">{course.instructor.students.toLocaleString()} estudiantes</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <School sx={{ mr: 0.5, fontSize: 20 }} />
                            <Typography variant="body2">{course.instructor.courses} cursos</Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                    <Typography paragraph>
                      {course.instructor.bio}
                    </Typography>
                  </Box>
                )}

                {/* Reviews Tab */}
                {selectedTab === 3 && (
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                      <Typography variant="h6">
                        Reseñas de estudiantes
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Rating value={course.rating} precision={0.1} readOnly />
                        <Typography sx={{ ml: 1 }}>
                          {course.rating} ({course.reviewsCount} reseñas)
                        </Typography>
                      </Box>
                    </Box>

                    {course.reviews && course.reviews.map((review) => (
                      <Card key={review.id} sx={{ mb: 2 }}>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar sx={{ mr: 2 }}>{review.avatar}</Avatar>
                              <Box>
                                <Typography variant="subtitle2" fontWeight="bold">
                                  {review.user}
                                </Typography>
                                <Rating value={review.rating} size="small" readOnly />
                              </Box>
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(review.date).toLocaleDateString()}
                            </Typography>
                          </Box>
                          <Typography paragraph>
                            {review.comment}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {review.helpful} personas encontraron esto útil
                          </Typography>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Card sx={{ position: 'sticky', top: 20 }}>
              <CardContent sx={{ p: 3 }}>
                {/* Price */}
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h4" fontWeight="bold" color="primary.main">
                      ${course.price}
                    </Typography>
                    {course.originalPrice && (
                      <Typography
                        variant="h6"
                        sx={{ textDecoration: 'line-through', color: 'text.secondary', ml: 1 }}
                      >
                        ${course.originalPrice}
                      </Typography>
                    )}
                  </Box>
                  {course.discount && (
                    <Chip
                      label={`${course.discount}% descuento`}
                      color="error"
                      size="small"
                    />
                  )}
                </Box>

                {/* Enrollment Button */}
                {course.isEnrolled ? (
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography variant="body2" color="success.main" gutterBottom>
                      Ya estás inscrito en este curso
                    </Typography>
                    <LinearProgress variant="determinate" value={course.progress} sx={{ mb: 2 }} />
                    <Typography variant="body2" color="text.secondary">
                      Progreso: {course.progress}%
                    </Typography>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      startIcon={<School />}
                      onClick={() => navigate(`/learn/${courseId}`)}
                      sx={{ mt: 2 }}
                    >
                      Continuar Aprendiendo
                    </Button>
                  </Box>
                ) : (
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<School />}
                    onClick={handleEnroll}
                    sx={{ mb: 3 }}
                  >
                    Materiales
                  </Button>
                )}

                <Divider sx={{ mb: 3 }} />

                {/* Course Features */}
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Este curso incluye:
                </Typography>
                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <VideoLibrary color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Videos en alta definición"
                      secondary={`${course.curriculum.reduce((acc, section) => 
                        acc + section.materials.filter(m => m.type === 'video').length, 0)} videos`}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <PictureAsPdf color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Materiales descargables"
                      secondary={`${course.curriculum.reduce((acc, section) => 
                        acc + section.materials.filter(m => m.type === 'pdf').length, 0)} recursos PDF`}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Assignment color="warning" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Ejercicios prácticos"
                      secondary={`${course.curriculum.reduce((acc, section) => 
                        acc + section.materials.filter(m => m.type === 'assignment').length, 0)} tareas`}
                    />
                  </ListItem>
                  {course.certificate && (
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        {/* <Certificate color="success" /> */}
                      </ListItemIcon>
                      <ListItemText primary="Certificado de finalización" />
                    </ListItem>
                  )}
                  {course.lifetime && (
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <AccessTime color="info" />
                      </ListItemIcon>
                      <ListItemText primary="Acceso de por vida" />
                    </ListItem>
                  )}
                  {course.mobile && (
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <Language color="secondary" />
                      </ListItemIcon>
                      <ListItemText primary="Acceso desde móvil y TV" />
                    </ListItem>
                  )}
                </List>

                <Divider sx={{ my: 3 }} />

                {/* Course Tags */}
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Etiquetas:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {course.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      size="small"
                      variant="outlined"
                      onClick={() => navigate(`/courses?tag=${tag}`)}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
                </Box>

                <Divider sx={{ my: 3 }} />

                {/* Last Updated */}
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                  <Update sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="body2">
                    Última actualización: {new Date(course.lastUpdated).toLocaleDateString()}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Enrollment Dialog */}
      <Dialog open={enrollmentDialog} onClose={() => setEnrollmentDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" fontWeight="bold">
            Confirmar Inscripción
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <School sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              {course.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Te estás inscribiendo en este curso por:
            </Typography>
            <Typography variant="h4" fontWeight="bold" color="primary.main" gutterBottom>
              ${course.price}
            </Typography>
            <Box sx={{ backgroundColor: 'grey.50', p: 2, borderRadius: 1, mt: 2 }}>
              <Typography variant="body2" gutterBottom>
                <strong>Incluye:</strong>
              </Typography>
              <Typography variant="body2">
                • Acceso completo al curso<br/>
                • Certificado de finalización<br/>
                • Acceso de por vida<br/>
                • Soporte del instructor
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setEnrollmentDialog(false)}>
            Cancelar
          </Button>
          <Button variant="contained" onClick={confirmEnroll} startIcon={<School />}>
            Confirmar Inscripción
          </Button>
        </DialogActions>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog 
        open={previewDialog} 
        onClose={() => setPreviewDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">
              Vista Previa: {previewContent?.title || ''}
            </Typography>
            <IconButton onClick={() => setPreviewDialog(false)}>
              <NavigateNext />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {previewContent?.type === 'video' ? (
            <Box
              sx={{
                height: 400,
                backgroundColor: 'grey.900',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 1
              }}
            >
              <Box sx={{ textAlign: 'center', color: 'white' }}>
                <PlayCircleOutline sx={{ fontSize: 80, mb: 2 }} />
                <Typography variant="h6">
                  Video: {previewContent.title}
                </Typography>
                <Typography variant="body2">
                  Duración: {previewContent.duration || 'N/A'}
                </Typography>
              </Box>
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <PictureAsPdf sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {previewContent?.title || 'Contenido no disponible'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Vista previa no disponible para este tipo de contenido
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          {!course.isEnrolled && (
            <Button variant="contained" onClick={handleEnroll} startIcon={<School />}>
              Inscribirse para acceso completo
            </Button>
          )}
          <Button onClick={() => setPreviewDialog(false)}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CourseDetailPage;