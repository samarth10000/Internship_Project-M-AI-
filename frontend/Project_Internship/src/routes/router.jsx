import { createBrowserRouter } from "react-router-dom";

// layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";

// guards
import ProtectedRoute from "../Components/ProtectedRoute";
import PublicOnlyRoute from "../Components/PublicOnlyRoute";

// pages
import SignupPage from "../Pages/Signuppage";
import SignInPage from "../Pages/Signinpage";
import AdminSignInPage from "../Pages/AdminSigninpage";
import AdminDashboard from "../Pages/AdminDashboard";

import BlogPage from "../Pages/BlogPage";
import CreateBlog from "../Pages/CreateBlog";
import SingleBlogPage from "../Pages/SingleBlogPage";

import ContactSupport from "../Pages/ContactUs";
import AboutUs from "../Pages/AboutUs";

// home sections
import Business from "../Components/Business";
import Features from "../Components/Features";
import HeroSection from "../Components/HeroSection";
import HeroVideo from "../Components/HeroVideo";
import Working from "../Components/HowWorking";
import IntegrationTools from "../Components/Integration";
import PricingPlan from "../Components/Pricing";
import Slider from "../Components/Slider";
import UserProfile from "../Components/UserProfile";

function Home() {
  return (
    <>
      <HeroSection />
      <HeroVideo />
      <Features />
      <Working />
      <Business />
      <PricingPlan />
      <IntegrationTools />
      <Slider />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <AboutUs /> },
      { path: "/contact", element: <ContactSupport /> },
      {
        path: "/profile",
        element: <UserProfile />,
      },

      {
        element: <ProtectedRoute />,
        children: [
          { path: "/blog-page", element: <BlogPage /> },
          { path: "/create-blog", element: <CreateBlog /> },
          { path: "/blog/:slug", element: <SingleBlogPage /> },
        ],
      },
    ],
  },

  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/signup", element: <SignupPage /> },
          { path: "/signin", element: <SignInPage /> },
          { path: "/login", element: <SignInPage /> },
          { path: "/get-started", element: <SignupPage /> },
        ],
      },
    ],
  },

  {
    element: <AdminLayout />,
    children: [
      { path: "/admin/login", element: <AdminSignInPage /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: "/admin/dashboard", element: <AdminDashboard /> }],
      },
    ],
  },

  { path: "*", element: <SignInPage /> },
]);

export default router;
