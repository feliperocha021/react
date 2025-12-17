import { useState } from 'react';
import './App.css'
import Pagination from './components/BuildingComponentLibrary/Pagination/Pagination';

const App = () => {
  const [page, setPage] = useState(1);
  return (
    <div>
      <h1>Página atual: {page}</h1>
      <Pagination
        currentPage={page}
        totalPages={5}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </div>
  );
};

export default App
