import { Routes, Route } from "react-router-dom";
import BooksPage from "./pages/BooksPage";
import BookDetailPage from "./pages/BookDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BooksPage />} />
      <Route path="/books/:id" element={<BookDetailPage />} />
    </Routes>
  );
}

export default App;