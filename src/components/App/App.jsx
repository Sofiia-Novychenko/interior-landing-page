import { lazy, Suspense } from "react";
import Layout from "../Layout/Layout";
import Loader from "../Loader/Loader";
import { Route, Routes } from "react-router-dom";

const HomePage = lazy(() => import("../../pages/HomePage/HomePage.jsx"));
const AboutPage = lazy(() => import("../../pages/AboutPage/AboutPage.jsx"));
const BlogPage = lazy(() => import("../../pages/BlogPage/BlogPage.jsx"));
const CartPage = lazy(() => import("../../pages/CartPage/CartPage.jsx"));
const CheckoutPage = lazy(() =>
  import("../../pages/CheckoutPage/CheckoutPage.jsx")
);
const ContactPage = lazy(() =>
  import("../../pages/ContactPage/ContactPage.jsx")
);
const ComparisonPage = lazy(() =>
  import("../../pages/ComparisonPage/ComparisonPage.jsx")
);
const DetailsPage = lazy(() =>
  import("../../pages/DetailsPage/DetailsPage.jsx")
);
const NotFoundPage = lazy(() =>
  import("../../pages/NotFoundPage/NotFoundPage.jsx")
);
const ShopPage = lazy(() => import("../../pages/ShopPage/ShopPage.jsx"));

function App() {
  return (
    <Layout>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:id" element={<DetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
