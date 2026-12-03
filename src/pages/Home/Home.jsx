import Categories from "../../components/Categories/Categories";
import Hero from "../../components/Hero/Hero";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import Features from "../../components/Features/Features";
function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <Features />
      <HowItWorks />
    </main>
  );
}

export default Home;
