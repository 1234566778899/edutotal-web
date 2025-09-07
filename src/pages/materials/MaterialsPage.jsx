import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
  LinearProgress,
  Avatar,
  Tooltip,
  Badge,
  Tabs,
  Tab,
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
  Search,
  FilterList,
  VideoLibrary,
  PictureAsPdf,
  Assignment,
  Download,
  PlayArrow,
  Visibility,
  CheckCircle,
  RadioButtonUnchecked,
  BookmarkBorder,
  Bookmark,
  Sort,
  ViewModule,
  ViewList,
  NavigateNext,
  School,
  AccessTime,
  Person,
  FolderOpen,
  Description,
  Quiz,
  CloudDownload,
  FilePresent,
  Article
} from '@mui/icons-material';
import Navbar from '../../components/common/Navbar';

const MaterialsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Estados
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedTab, setSelectedTab] = useState(0);
  const [savedMaterials, setSavedMaterials] = useState(new Set());
  const [previewDialog, setPreviewDialog] = useState(false);
  const [previewContent, setPreviewContent] = useState(null);

  // Datos de ejemplo
  const mockCourses = [
    { id: 1, title: 'Desarrollo Web Frontend con React', color: '#1976d2' },
    { id: 2, title: 'Diseño UX/UI Completo', color: '#388e3c' },
    { id: 3, title: 'Data Science con Python', color: '#f57c00' },
    { id: 4, title: 'Marketing Digital Estratégico', color: '#7b1fa2' }
  ];

  const mockMaterials = [
    {
      id: 1,
      title: 'Introducción a React Hooks',
      type: 'video',
      courseId: 1,
      courseName: 'Desarrollo Web Frontend con React',
      duration: '25:30',
      size: '120 MB',
      description: 'Aprende los conceptos fundamentales de React Hooks y cómo transforman el desarrollo.',
      instructor: 'María González',
      dateAdded: '2024-08-20',
      lastAccessed: '2024-08-22',
      completed: true,
      progress: 100,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['React', 'Hooks', 'JavaScript'],
      difficulty: 'Intermedio'
    },
    {
      id: 2,
      title: 'Guía completa de CSS Grid',
      type: 'pdf',
      courseId: 1,
      courseName: 'Desarrollo Web Frontend con React',
      pages: 45,
      size: '8.5 MB',
      description: 'Manual completo con ejemplos prácticos de CSS Grid Layout.',
      instructor: 'María González',
      dateAdded: '2024-08-18',
      lastAccessed: '2024-08-21',
      completed: false,
      progress: 60,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['CSS', 'Grid', 'Layout'],
      difficulty: 'Intermedio'
    },
    {
      id: 3,
      title: 'Ejercicios: Componentes React',
      type: 'assignment',
      courseId: 1,
      courseName: 'Desarrollo Web Frontend con React',
      questions: 15,
      size: '2.1 MB',
      description: 'Conjunto de ejercicios prácticos para dominar los componentes de React.',
      instructor: 'María González',
      dateAdded: '2024-08-15',
      lastAccessed: '2024-08-19',
      completed: false,
      progress: 30,
      downloadable: false,
      thumbnail: '/api/placeholder/300/200',
      tags: ['React', 'Componentes', 'Práctica'],
      difficulty: 'Intermedio',
      dueDate: '2024-08-30'
    },
    {
      id: 4,
      title: 'Principios de Diseño UX',
      type: 'video',
      courseId: 2,
      courseName: 'Diseño UX/UI Completo',
      duration: '35:15',
      size: '180 MB',
      description: 'Fundamentos esenciales del diseño de experiencia de usuario.',
      instructor: 'Carlos Ruiz',
      dateAdded: '2024-08-14',
      lastAccessed: '2024-08-20',
      completed: true,
      progress: 100,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['UX', 'Diseño', 'Principios'],
      difficulty: 'Principiante'
    },
    {
      id: 5,
      title: 'Wireframes y Prototipos',
      type: 'pdf',
      courseId: 2,
      courseName: 'Diseño UX/UI Completo',
      pages: 32,
      size: '12.3 MB',
      description: 'Guía práctica para crear wireframes efectivos y prototipos interactivos.',
      instructor: 'Carlos Ruiz',
      dateAdded: '2024-08-12',
      lastAccessed: '2024-08-18',
      completed: false,
      progress: 80,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['Wireframes', 'Prototipos', 'Figma'],
      difficulty: 'Intermedio'
    },
    {
      id: 6,
      title: 'Análisis de datos con Pandas',
      type: 'video',
      courseId: 3,
      courseName: 'Data Science con Python',
      duration: '42:20',
      size: '220 MB',
      description: 'Manipulación y análisis de datos usando la librería Pandas de Python.',
      instructor: 'Ana López',
      dateAdded: '2024-08-10',
      lastAccessed: '2024-08-16',
      completed: false,
      progress: 45,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['Python', 'Pandas', 'Data Science'],
      difficulty: 'Avanzado'
    },
    {
      id: 7,
      title: 'Proyecto: Dashboard de Ventas',
      type: 'assignment',
      courseId: 3,
      courseName: 'Data Science con Python',
      questions: 8,
      size: '5.2 MB',
      description: 'Crear un dashboard interactivo para análisis de datos de ventas.',
      instructor: 'Ana López',
      dateAdded: '2024-08-08',
      lastAccessed: '2024-08-14',
      completed: false,
      progress: 0,
      downloadable: false,
      thumbnail: '/api/placeholder/300/200',
      tags: ['Dashboard', 'Visualization', 'Python'],
      difficulty: 'Avanzado',
      dueDate: '2024-09-01'
    },
    {
      id: 8,
      title: 'Estrategias de SEO 2024',
      type: 'pdf',
      courseId: 4,
      courseName: 'Marketing Digital Estratégico',
      pages: 28,
      size: '6.8 MB',
      description: 'Las últimas estrategias y técnicas de SEO para mejorar el posicionamiento.',
      instructor: 'Roberto Martín',
      dateAdded: '2024-08-05',
      lastAccessed: '2024-08-12',
      completed: true,
      progress: 100,
      downloadable: true,
      thumbnail: '/api/placeholder/300/200',
      tags: ['SEO', 'Marketing', 'Estrategia'],
      difficulty: 'Intermedio'
    }
  ];

  // Simular carga de datos
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMaterials(mockMaterials);
      setCourses(mockCourses);
      
      // Aplicar filtros de URL si existen
      const courseFilter = searchParams.get('course');
      const typeFilter = searchParams.get('type');
      if (courseFilter) setSelectedCourse(courseFilter);
      if (typeFilter) setSelectedType(typeFilter);
      
      setLoading(false);
    };
    loadData();
  }, [searchParams]);

  // Filtrar y ordenar materiales
  const filteredAndSortedMaterials = useMemo(() => {
    let filtered = materials.filter(material => {
      const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           material.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           material.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCourse = selectedCourse === '' || material.courseId.toString() === selectedCourse;
      const matchesType = selectedType === '' || material.type === selectedType;
      const matchesStatus = selectedStatus === '' || 
                           (selectedStatus === 'completed' && material.completed) ||
                           (selectedStatus === 'in-progress' && !material.completed && material.progress > 0) ||
                           (selectedStatus === 'not-started' && material.progress === 0);

      return matchesSearch && matchesCourse && matchesType && matchesStatus;
    });

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.lastAccessed) - new Date(a.lastAccessed);
        case 'alphabetical':
          return a.title.localeCompare(b.title);
        case 'progress':
          return b.progress - a.progress;
        case 'date-added':
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        default:
          return 0;
      }
    });

    return filtered;
  }, [materials, searchTerm, selectedCourse, selectedType, selectedStatus, sortBy]);

  // Agrupar materiales por tipo para las tabs
  const materialsByType = useMemo(() => {
    const grouped = {
      all: filteredAndSortedMaterials,
      video: filteredAndSortedMaterials.filter(m => m.type === 'video'),
      pdf: filteredAndSortedMaterials.filter(m => m.type === 'pdf'),
      assignment: filteredAndSortedMaterials.filter(m => m.type === 'assignment')
    };
    return grouped;
  }, [filteredAndSortedMaterials]);

  // Funciones
  const handleSaveMaterial = (materialId) => {
    const newSavedMaterials = new Set(savedMaterials);
    if (newSavedMaterials.has(materialId)) {
      newSavedMaterials.delete(materialId);
    } else {
      newSavedMaterials.add(materialId);
    }
    setSavedMaterials(newSavedMaterials);
  };

  const handlePreview = (material) => {
    setPreviewContent(material);
    setPreviewDialog(true);
  };

  const handleDownload = (material) => {
    console.log('Downloading:', material.title);
    // Aquí iría la lógica de descarga
  };

  const handleMarkComplete = (materialId) => {
    setMaterials(prev => prev.map(material => 
      material.id === materialId 
        ? { ...material, completed: !material.completed, progress: material.completed ? 0 : 100 }
        : material
    ));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCourse('');
    setSelectedType('');
    setSelectedStatus('');
  };

  const renderMaterialIcon = (type, size = 'medium') => {
    const iconSize = size === 'large' ? 40 : size === 'medium' ? 24 : 20;
    switch (type) {
      case 'video':
        return <VideoLibrary sx={{ fontSize: iconSize }} color="primary" />;
      case 'pdf':
        return <PictureAsPdf sx={{ fontSize: iconSize }} color="error" />;
      case 'assignment':
        return <Assignment sx={{ fontSize: iconSize }} color="warning" />;
      default:
        return <Description sx={{ fontSize: iconSize }} />;
    }
  };

  const renderMaterialInfo = (material) => {
    switch (material.type) {
      case 'video':
        return `${material.duration} • ${material.size}`;
      case 'pdf':
        return `${material.pages} páginas • ${material.size}`;
      case 'assignment':
        return `${material.questions} ejercicios`;
      default:
        return material.size;
    }
  };

  const renderMaterialCard = (material) => (
    <Card
      key={material.id}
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
      {/* Material Thumbnail */}
      <Box
        sx={{
          height: 180,
          backgroundColor: 'grey.200',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {renderMaterialIcon(material.type, 'large')}
        
        {/* Status Badge */}
        {material.completed && (
          <Chip
            icon={<CheckCircle />}
            label="Completado"
            size="small"
            color="success"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12
            }}
          />
        )}

        {/* Due Date Badge */}
        {material.type === 'assignment' && material.dueDate && !material.completed && (
          <Chip
            label={`Vence: ${new Date(material.dueDate).toLocaleDateString()}`}
            size="small"
            color="warning"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12
            }}
          />
        )}

        {/* Action Buttons */}
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            gap: 1
          }}
        >
          <Tooltip title={savedMaterials.has(material.id) ? "Quitar de guardados" : "Guardar material"}>
            <IconButton
              size="small"
              sx={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
              onClick={() => handleSaveMaterial(material.id)}
            >
              {savedMaterials.has(material.id) ? <Bookmark color="primary" /> : <BookmarkBorder />}
            </IconButton>
          </Tooltip>
          {material.downloadable && (
            <Tooltip title="Descargar">
              <IconButton
                size="small"
                sx={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
                onClick={() => handleDownload(material)}
              >
                <Download />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        {/* Course and Type */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Chip 
            label={material.courseName} 
            size="small" 
            variant="outlined"
            sx={{ maxWidth: '70%' }}
          />
          <Chip 
            label={material.difficulty} 
            size="small" 
            color="primary"
          />
        </Box>

        {/* Title */}
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {material.title}
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.4 }}>
          {material.description}
        </Typography>

        {/* Instructor */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ width: 24, height: 24, mr: 1, backgroundColor: 'secondary.main', fontSize: '0.8rem' }}>
            {material.instructor.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <Typography variant="body2" color="text.secondary">
            {material.instructor}
          </Typography>
        </Box>

        {/* Progress */}
        {material.progress > 0 && (
          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Progreso</Typography>
              <Typography variant="body2">{material.progress}%</Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={material.progress}
              color={material.completed ? "success" : "primary"}
            />
          </Box>
        )}

        {/* Material Info */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          <AccessTime sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
          {renderMaterialInfo(material)}
        </Typography>

        {/* Tags */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {material.tags.slice(0, 3).map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.7rem', height: 20 }}
            />
          ))}
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        <Grid container spacing={1}>
          <Grid item xs={6}>
            <Button
              fullWidth
              variant="contained"
              size="small"
              startIcon={material.type === 'video' ? <PlayArrow /> : <Visibility />}
              onClick={() => handlePreview(material)}
            >
              {material.type === 'assignment' ? 'Resolver' : 'Ver'}
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button
              fullWidth
              variant="outlined"
              size="small"
              startIcon={material.completed ? <RadioButtonUnchecked /> : <CheckCircle />}
              onClick={() => handleMarkComplete(material.id)}
            >
              {material.completed ? 'Desmarcar' : 'Completar'}
            </Button>
          </Grid>
        </Grid>
      </CardActions>
    </Card>
  );

  const renderMaterialList = (material) => (
    <Card key={material.id} sx={{ mb: 2 }}>
      <CardContent>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={1}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              {renderMaterialIcon(material.type)}
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="h6" gutterBottom>
              {material.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {material.description}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label={material.courseName} size="small" variant="outlined" />
              <Typography variant="body2" color="text.secondary">
                {renderMaterialInfo(material)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={2}>
            {material.progress > 0 && (
              <Box>
                <Typography variant="body2" align="center" gutterBottom>
                  {material.progress}%
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={material.progress}
                  color={material.completed ? "success" : "primary"}
                />
              </Box>
            )}
          </Grid>
          <Grid item xs={12} sm={3}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                size="small"
                startIcon={material.type === 'video' ? <PlayArrow /> : <Visibility />}
                onClick={() => handlePreview(material)}
              >
                {material.type === 'assignment' ? 'Resolver' : 'Ver'}
              </Button>
              {material.downloadable && (
                <IconButton size="small" onClick={() => handleDownload(material)}>
                  <Download />
                </IconButton>
              )}
              <IconButton size="small" onClick={() => handleSaveMaterial(material.id)}>
                {savedMaterials.has(material.id) ? <Bookmark color="primary" /> : <BookmarkBorder />}
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {[...Array(6)].map((_, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card>
                <Skeleton variant="rectangular" height={180} />
                <CardContent>
                  <Skeleton variant="text" height={32} />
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

  const currentMaterials = materialsByType[['all', 'video', 'pdf', 'assignment'][selectedTab]];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', py: 4 }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link color="inherit" href="/" onClick={() => navigate('/')}>
            Inicio
          </Link>
          <Typography color="text.primary">Mis Materiales</Typography>
        </Breadcrumbs>

        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Mis Materiales de Estudio
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Accede a todos tus videos, documentos y tareas desde un solo lugar
          </Typography>
        </Box>

        {/* Filters */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Buscar materiales..."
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

            {/* Course Filter */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Curso</InputLabel>
                <Select
                  value={selectedCourse}
                  label="Curso"
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <MenuItem value="">Todos</MenuItem>
                  {courses.map((course) => (
                    <MenuItem key={course.id} value={course.id.toString()}>
                      {course.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Type Filter */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Tipo</InputLabel>
                <Select
                  value={selectedType}
                  label="Tipo"
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <MenuItem value="">Todos</MenuItem>
                  <MenuItem value="video">Videos</MenuItem>
                  <MenuItem value="pdf">PDFs</MenuItem>
                  <MenuItem value="assignment">Tareas</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Status Filter */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Estado</InputLabel>
                <Select
                  value={selectedStatus}
                  label="Estado"
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  <MenuItem value="">Todos</MenuItem>
                  <MenuItem value="completed">Completados</MenuItem>
                  <MenuItem value="in-progress">En progreso</MenuItem>
                  <MenuItem value="not-started">Sin empezar</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Sort and View */}
            <Grid item xs={12} sm={6} md={2}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <FormControl size="small" sx={{ minWidth: 100 }}>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="recent">Recientes</MenuItem>
                    <MenuItem value="alphabetical">A-Z</MenuItem>
                    <MenuItem value="progress">Progreso</MenuItem>
                    <MenuItem value="date-added">Fecha</MenuItem>
                  </Select>
                </FormControl>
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
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button size="small" onClick={clearFilters}>
              Limpiar filtros
            </Button>
            <Typography variant="body2" color="text.secondary">
              {currentMaterials.length} materiales encontrados
            </Typography>
          </Box>
        </Paper>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={selectedTab}
            onChange={(e, newValue) => setSelectedTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab 
              label={
                <Badge badgeContent={materialsByType.all.length} color="primary">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FolderOpen />
                    Todos
                  </Box>
                </Badge>
              } 
            />
            <Tab 
              label={
                <Badge badgeContent={materialsByType.video.length} color="primary">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <VideoLibrary />
                    Videos
                  </Box>
                </Badge>
              } 
            />
            <Tab 
              label={
                <Badge badgeContent={materialsByType.pdf.length} color="error">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PictureAsPdf />
                    PDFs
                  </Box>
                </Badge>
              } 
            />
            <Tab 
              label={
                <Badge badgeContent={materialsByType.assignment.length} color="warning">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Assignment />
                    Tareas
                  </Box>
                </Badge>
              } 
            />
          </Tabs>
        </Paper>

        {/* Materials Grid/List */}
        {currentMaterials.length > 0 ? (
          viewMode === 'grid' ? (
            <Grid container spacing={3}>
              {currentMaterials.map((material) => (
                <Grid item xs={12} sm={6} md={4} key={material.id}>
                  {renderMaterialCard(material)}
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box>
              {currentMaterials.map((material) => renderMaterialList(material))}
            </Box>
          )
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <FolderOpen sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No se encontraron materiales
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Prueba ajustando los filtros o inscríbete en más cursos
            </Typography>
            <Button 
              variant="outlined" 
              onClick={() => navigate('/courses')}
              startIcon={<School />}
            >
              Explorar Cursos
            </Button>
          </Box>
        )}

        {/* Quick Stats */}
        <Paper sx={{ mt: 4, p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Estadísticas de Progreso
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="primary.main">
                  {materials.filter(m => m.completed).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completados
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="warning.main">
                  {materials.filter(m => m.progress > 0 && !m.completed).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  En Progreso
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="error.main">
                  {materials.filter(m => m.type === 'assignment' && !m.completed).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Tareas Pendientes
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="success.main">
                  {Math.round(materials.reduce((acc, m) => acc + m.progress, 0) / materials.length)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Progreso General
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Preview Dialog */}
      <Dialog 
        open={previewDialog} 
        onClose={() => setPreviewDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {renderMaterialIcon(previewContent?.type)}
              <Typography variant="h6">
                {previewContent?.title || ''}
              </Typography>
            </Box>
            <Chip 
              label={previewContent?.courseName || ''} 
              size="small" 
              variant="outlined" 
            />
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
                borderRadius: 1,
                mb: 2
              }}
            >
              <Box sx={{ textAlign: 'center', color: 'white' }}>
                <PlayArrow sx={{ fontSize: 80, mb: 2 }} />
                <Typography variant="h6">
                  {previewContent?.title}
                </Typography>
                <Typography variant="body2">
                  Duración: {previewContent?.duration || 'N/A'}
                </Typography>
              </Box>
            </Box>
          ) : previewContent?.type === 'pdf' ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <PictureAsPdf sx={{ fontSize: 80, color: 'error.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {previewContent?.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {previewContent?.pages} páginas • {previewContent?.size}
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<FilePresent />}
                sx={{ mt: 2 }}
              >
                Abrir PDF
              </Button>
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Assignment sx={{ fontSize: 80, color: 'warning.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                {previewContent?.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {previewContent?.questions} ejercicios
              </Typography>
              {previewContent?.dueDate && (
                <Chip 
                  label={`Fecha límite: ${new Date(previewContent.dueDate).toLocaleDateString()}`}
                  color="warning"
                  sx={{ mt: 1 }}
                />
              )}
              <Box sx={{ mt: 3 }}>
                <Button 
                  variant="contained" 
                  startIcon={<Quiz />}
                  sx={{ mr: 2 }}
                >
                  Comenzar Tarea
                </Button>
                <Button 
                  variant="outlined" 
                  startIcon={<Article />}
                >
                  Ver Instrucciones
                </Button>
              </Box>
            </Box>
          )}
          
          {/* Material Description */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Descripción
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {previewContent?.description}
            </Typography>
            
            {/* Tags */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
              {previewContent?.tags?.map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Box>
          </Box>

          {/* Progress Section */}
          {previewContent?.progress > 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Tu Progreso
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ width: '100%' }}>
                  <LinearProgress 
                    variant="determinate" 
                    value={previewContent.progress}
                    color={previewContent.completed ? "success" : "primary"}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
                <Typography variant="body2" fontWeight="bold">
                  {previewContent.progress}%
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', gap: 2, width: '100%', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {previewContent?.downloadable && (
                <Button 
                  startIcon={<Download />}
                  onClick={() => handleDownload(previewContent)}
                >
                  Descargar
                </Button>
              )}
              <Button 
                startIcon={savedMaterials.has(previewContent?.id) ? <Bookmark /> : <BookmarkBorder />}
                onClick={() => handleSaveMaterial(previewContent?.id)}
                color={savedMaterials.has(previewContent?.id) ? "primary" : "inherit"}
              >
                {savedMaterials.has(previewContent?.id) ? 'Guardado' : 'Guardar'}
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button onClick={() => setPreviewDialog(false)}>
                Cerrar
              </Button>
              <Button 
                variant="contained"
                startIcon={previewContent?.completed ? <RadioButtonUnchecked /> : <CheckCircle />}
                onClick={() => {
                  handleMarkComplete(previewContent?.id);
                  setPreviewDialog(false);
                }}
              >
                {previewContent?.completed ? 'Marcar Incompleto' : 'Marcar Completo'}
              </Button>
            </Box>
          </Box>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MaterialsPage;