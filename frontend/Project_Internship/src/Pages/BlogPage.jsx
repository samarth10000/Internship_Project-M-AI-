import Header from "../Components/Header";
import Footer from "../Components/Footer";
import BlogCrosle from "../Components/BlogCrosle";
import NewsInsightsSection from "../Components/Newsandinsight";
import CreateBlogButton from "../Components/Button";

export default function BlogPage() {
  return (
    <>
      <Header />
      <BlogCrosle />
      <NewsInsightsSection />
      <CreateBlogButton />
      <Footer />
    </>
  );
}
