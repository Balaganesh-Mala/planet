import{ BrowserRouter as Router, Routes, Route} from 'react-router-dom';  
import Home from './pages/Home.jsx';
import ProductsPage from './pages/ProductsPage.jsx';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<ProductsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
