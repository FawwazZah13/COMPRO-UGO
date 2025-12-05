import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import ProductPage from "./pages/ProductPage"
import QuestionPage from "./pages/QuestionPage"
import TestimoniPage from "./pages/TestimoniPage"

function App() {
  return <div>

    {/* Navbar */}
    <Navbar />

    {/* Home Page */}
    <HomePage />

    {/* Product Page */}
    <ProductPage />

    {/* Testimoni Page */}
    <TestimoniPage />

    {/* Question Page */}
    <QuestionPage />

    {/* Footer */}
    <Footer />

  </div>
}

export default App