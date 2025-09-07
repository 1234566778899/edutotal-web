import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Pagination,
  Rating,
  LinearProgress,
  IconButton,
  Tooltip,
  Skeleton,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Search,
  FilterList,
  ExpandMore,
  School,
  VideoLibrary,
  PictureAsPdf,
  Assignment,
  People,
  AccessTime,
  Star,
  BookmarkBorder,
  Bookmark,
  ViewModule,
  ViewList,
  Sort
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';

const CoursesPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Estados
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [durationRange, setDurationRange] = useState([0, 20]);
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [savedCourses, setSavedCourses] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 9;

  // Datos de ejemplo de cursos
  const mockCourses = [
    {
      id: 1,
      title: 'Desarrollo Web Frontend con React',
      description: 'Aprende a crear aplicaciones web modernas con React, JavaScript ES6+, y las mejores prácticas de desarrollo frontend.',
      instructor: 'María González',
      instructorAvatar: 'MG',
      category: 'Programación',
      level: 'Intermedio',
      duration: 12,
      students: 2456,
      rating: 4.8,
      reviews: 342,
      price: 89.99,
      videoCount: 45,
      pdfCount: 12,
      assignmentCount: 8,
      progress: 0,
      isEnrolled: false,
      thumbnail: '/api/placeholder/400/250',
      tags: ['React', 'JavaScript', 'CSS', 'HTML'],
      lastUpdated: '2024-08-15'
    },
    {
      id: 2,
      title: 'Diseño UX/UI Completo',
      description: 'Domina los principios del diseño de experiencia de usuario y aprende a crear interfaces intuitivas y atractivas.',
      instructor: 'Carlos Ruiz',
      instructorAvatar: 'CR',
      category: 'Diseño',
      level: 'Principiante',
      duration: 8,
      students: 1890,
      rating: 4.9,
      reviews: 278,
      price: 79.99,
      videoCount: 32,
      pdfCount: 15,
      assignmentCount: 6,
      progress: 45,
      isEnrolled: true,
      thumbnail: '/api/placeholder/400/250',
      tags: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      lastUpdated: '2024-08-20'
    },
    {
      id: 3,
      title: 'Data Science con Python',
      description: 'Análisis de datos, machine learning y visualización usando Python, pandas, numpy y scikit-learn.',
      instructor: 'Ana López',
      instructorAvatar: 'AL',
      category: 'Data Science',
      level: 'Avanzado',
      duration: 16,
      students: 3122,
      rating: 4.7,
      reviews: 456,
      price: 129.99,
      videoCount: 68,
      pdfCount: 20,
      assignmentCount: 12,
      progress: 0,
      isEnrolled: false,
      thumbnail: '/api/placeholder/400/250',
      tags: ['Python', 'Pandas', 'Machine Learning', 'Jupyter'],
      lastUpdated: '2024-08-10'
    },
    {
      id: 4,
      title: 'Marketing Digital Estratégico',
      description: 'Estrategias completas de marketing digital, SEO, SEM, redes sociales y análisis de métricas.',
      instructor: 'Roberto Martín',
      instructorAvatar: 'RM',
      category: 'Marketing',
      level: 'Intermedio',
      duration: 10,
      students: 1567,
      rating: 4.6,
      reviews: 234,
      price: 69.99,
      videoCount: 38,
      pdfCount: 18,
      assignmentCount: 10,
      progress: 0,
      isEnrolled: false,
      thumbnail: '/api/placeholder/400/250',
      tags: ['SEO', 'Google Ads', 'Social Media', 'Analytics'],
      lastUpdated: '2024-08-12'
    },
    {
      id: 5,
      title: 'Fotografía Digital Profesional',
      description: 'Técnicas avanzadas de fotografía, composición, iluminación y edición con Lightroom y Photoshop.',
      instructor: 'Laura Sánchez',
      instructorAvatar: 'LS',
      category: 'Arte',
      level: 'Principiante',
      duration: 6,
      students: 987,
      rating: 4.8,
      reviews: 156,
      price: 59.99,
      videoCount: 28,
      pdfCount: 8,
      assignmentCount: 5,
      progress: 0,
      isEnrolled: false,
      thumbnail: '/api/placeholder/400/250',
      tags: ['Photography', 'Lightroom', 'Photoshop', 'Composition'],
      lastUpdated: '2024-08-18'
    },
    {
      id: 6,
      title: 'Inglés para Negocios',
      description: 'Mejora tu inglés profesional para presentaciones, reuniones, emails y negociaciones internacionales.',
      instructor: 'Michael Johnson',
      instructorAvatar: 'MJ',
      category: 'Idiomas',
      level: 'Intermedio',
      duration: 14,
      students: 2234,
      rating: 4.5,
      reviews: 367,
      price: 99.99,
      videoCount: 52,
      pdfCount: 25,
      assignmentCount: 15,
      progress: 0,
      isEnrolled: false,
      thumbnail: '/api/placeholder/400/250',
      tags: ['Business English', 'Presentations', 'Emails', 'Negotiations'],
      lastUpdated: '2024-08-14'
    }
  ];

  // Categorías y niveles disponibles
  const categories = ['Programación', 'Diseño', 'Data Science', 'Marketing', 'Arte', 'Idiomas'];
  const levels = ['Principiante', 'Intermedio', 'Avanzado'];
  const instructors = [...new Set(mockCourses.map(course => course.instructor))];

  // Simular carga de datos
  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCourses(mockCourses);
      setLoading(false);
    };
    loadCourses();
  }, []);

  // Filtrar y ordenar cursos
  const filteredAndSortedCourses = useMemo(() => {
    let filtered = courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === '' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === '' || course.level === selectedLevel;
      const matchesInstructor = selectedInstructor === '' || course.instructor === selectedInstructor;
      const matchesDuration = course.duration >= durationRange[0] && course.duration <= durationRange[1];

      return matchesSearch && matchesCategory && matchesLevel && matchesInstructor && matchesDuration;
    });

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.students - a.students;
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return new Date(b.lastUpdated) - new Date(a.lastUpdated);
        default:
          return 0;
      }
    });

    return filtered;
  }, [courses, searchTerm, selectedCategory, selectedLevel, selectedInstructor, durationRange, sortBy]);

  // Paginación
  const totalPages = Math.ceil(filteredAndSortedCourses.length / coursesPerPage);
  const paginatedCourses = filteredAndSortedCourses.slice(
    (currentPage - 1) * coursesPerPage,
    currentPage * coursesPerPage
  );

  // Funciones
  const handleSaveCourse = (courseId) => {
    const newSavedCourses = new Set(savedCourses);
    if (newSavedCourses.has(courseId)) {
      newSavedCourses.delete(courseId);
    } else {
      newSavedCourses.add(courseId);
    }
    setSavedCourses(newSavedCourses);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedLevel('');
    setSelectedInstructor('');
    setDurationRange([0, 20]);
    setCurrentPage(1);
  };

  const renderCourseCard = (course) => (
    <Card
      key={course.id}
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
      {/* Course Image */}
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
        <School sx={{ fontSize: 60, color: 'grey.400' }} />
        {course.isEnrolled && (
          <Chip
            label="Inscrito"
            size="small"
            color="success"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12
            }}
          />
        )}
        <Tooltip title={savedCourses.has(course.id) ? "Quitar de guardados" : "Guardar curso"}>
          <IconButton
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              backgroundColor: 'rgba(255,255,255,0.9)',
              '&:hover': { backgroundColor: 'white' }
            }}
            onClick={() => handleSaveCourse(course.id)}
          >
            {savedCourses.has(course.id) ? <Bookmark color="primary" /> : <BookmarkBorder />}
          </IconButton>
        </Tooltip>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        {/* Category and Level */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Chip label={course.category} size="small" variant="outlined" />
          <Chip label={course.level} size="small" color="primary" />
        </Box>

        {/* Title */}
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {course.title}
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.4 }}>
          {course.description}
        </Typography>

        {/* Instructor */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ width: 32, height: 32, mr: 1, backgroundColor: 'secondary.main' }}>
            {course.instructorAvatar}
          </Avatar>
          <Typography variant="body2" color="text.secondary">
            {course.instructor}
          </Typography>
        </Box>

        {/* Progress bar for enrolled courses */}
        {course.isEnrolled && (
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Progreso</Typography>
              <Typography variant="body2">{course.progress}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={course.progress} />
          </Box>
        )}

        {/* Rating and Students */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Rating value={course.rating} precision={0.1} size="small" readOnly />
            <Typography variant="body2" sx={{ ml: 1 }}>
              {course.rating} ({course.reviews})
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            <People sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
            {course.students.toLocaleString()}
          </Typography>
        </Box>

        {/* Course Materials */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <VideoLibrary sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {course.videoCount}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <PictureAsPdf sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {course.pdfCount}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Assignment sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {course.assignmentCount}
            </Typography>
          </Box>
        </Box>

        {/* Duration and Price */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            <AccessTime sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
            {course.duration} semanas
          </Typography>
          <Typography variant="h6" fontWeight="bold" color="primary.main">
            ${course.price}
          </Typography>
        </Box>

        {/* Tags */}
        <Box sx={{ mt: 2 }}>
          {course.tags.slice(0, 3).map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        <Button
          fullWidth
          variant={course.isEnrolled ? "outlined" : "contained"}
          onClick={() => navigate(`/courses/${course.id}`)}
        >
          {course.isEnrolled ? "Continuar Curso" : "Ver Detalles"}
        </Button>
      </CardActions>
    </Card>
  );

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {[...Array(6)].map((_, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card>
                <Skeleton variant="rectangular" height={200} />
                <CardContent>
                  <Skeleton variant="text" height={32} />
                  <Skeleton variant="text" height={20} />
                  <Skeleton variant="text" height={20} />
                  <Skeleton variant="text" height={20} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 4 }}>
         <Navbar/>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography sx={{mt:4}} variant="h4" fontWeight="bold" gutterBottom>
            Todos los Cursos
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Explora nuestra colección completa de cursos y encuentra el perfecto para ti
          </Typography>
        </Box>

        {/* Search and Filters */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Buscar cursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Category Filter */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Categoría</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Categoría"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <MenuItem value="">Todas</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Level Filter */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Nivel</InputLabel>
                <Select
                  value={selectedLevel}
                  label="Nivel"
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <MenuItem value="">Todos</MenuItem>
                  {levels.map((level) => (
                    <MenuItem key={level} value={level}>
                      {level}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Sort */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Ordenar por</InputLabel>
                <Select
                  value={sortBy}
                  label="Ordenar por"
                  onChange={(e) => setSortBy(e.target.value)}
                  startAdornment={<Sort sx={{ mr: 1 }} />}
                >
                  <MenuItem value="popularity">Popularidad</MenuItem>
                  <MenuItem value="rating">Mejor valorado</MenuItem>
                  <MenuItem value="newest">Más reciente</MenuItem>
                  <MenuItem value="price-low">Precio: Menor a mayor</MenuItem>
                  <MenuItem value="price-high">Precio: Mayor a menor</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* View Mode Toggle */}
            <Grid item xs={12} sm={6} md={2}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <IconButton
                    onClick={() => setViewMode('grid')}
                    color={viewMode === 'grid' ? 'primary' : 'default'}
                  >
                    <ViewModule />
                  </IconButton>
                  <IconButton
                    onClick={() => setViewMode('list')}
                    color={viewMode === 'list' ? 'primary' : 'default'}
                  >
                    <ViewList />
                  </IconButton>
                </Box>
                <Button size="small" onClick={clearFilters}>
                  Limpiar
                </Button>
              </Box>
            </Grid>
          </Grid>

          {/* Advanced Filters */}
          <Accordion sx={{ mt: 2 }}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <FilterList sx={{ mr: 1 }} />
              <Typography>Filtros Avanzados</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Instructor</InputLabel>
                    <Select
                      value={selectedInstructor}
                      label="Instructor"
                      onChange={(e) => setSelectedInstructor(e.target.value)}
                    >
                      <MenuItem value="">Todos</MenuItem>
                      {instructors.map((instructor) => (
                        <MenuItem key={instructor} value={instructor}>
                          {instructor}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography gutterBottom>
                    Duración (semanas): {durationRange[0]} - {durationRange[1]}
                  </Typography>
                  <Slider
                    value={durationRange}
                    onChange={(e, newValue) => setDurationRange(newValue)}
                    valueLabelDisplay="auto"
                    min={0}
                    max={20}
                    marks={[
                      { value: 0, label: '0' },
                      { value: 10, label: '10' },
                      { value: 20, label: '20+' }
                    ]}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Paper>

        {/* Results Count */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="body1">
            Mostrando {paginatedCourses.length} de {filteredAndSortedCourses.length} cursos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Página {currentPage} de {totalPages}
          </Typography>
        </Box>

        {/* Courses Grid */}
        <Grid container spacing={3}>
          {paginatedCourses.map((course) => (
            <Grid item xs={12} sm={6} md={4} key={course.id}>
              {renderCourseCard(course)}
            </Grid>
          ))}
        </Grid>

        {/* No Results */}
        {filteredAndSortedCourses.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <School sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No se encontraron cursos
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Prueba ajustando los filtros o términos de búsqueda
            </Typography>
            <Button variant="outlined" onClick={clearFilters}>
              Limpiar filtros
            </Button>
          </Box>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(e, page) => setCurrentPage(page)}
              color="primary"
              size={isMobile ? "small" : "medium"}
            />
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default CoursesPage;