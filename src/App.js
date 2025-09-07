import { Route, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider, useFirebaseApp } from 'reactfire';
import { AuthContextApp } from './contexts/AuthContextApp';
import { getAuth } from 'firebase/auth';
import  HomePage  from './pages/HomePage';
import CoursesPage from './pages/courses/CoursesPage';
import CourseDetailPage from './pages/courses/CourseDetailPage';
import MaterialsPage from './pages/materials/MaterialsPage';
import LoginPage from './pages/auth/LoginPage';

function App() {
  const firestoreInstance = getAuth(useFirebaseApp());
  return (
    <>
      <AuthProvider sdk={firestoreInstance}>
        <AuthContextApp>
          <Routes>
            <Route exact path='/' element={<HomePage />} />
            <Route exact path='/courses' element={<CoursesPage />} />
            <Route exact path='/courses/:id' element={<CourseDetailPage />} />
            <Route exact path='/materials/:id' element={<MaterialsPage />} />
            <Route exact path='/login' element={<LoginPage />} />
          </Routes>
        </AuthContextApp>
      </AuthProvider>
    </>
  );
}

export default App;
