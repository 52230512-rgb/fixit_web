import Categories from "../../components/Categories/Categories";
import Hero from "../../components/Hero/Hero";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import Features from "../../components/Features/Features";
import CtaBand from "../../components/CtaBand/CtaBand";
function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <Features />
      <HowItWorks />
      <CtaBand />
    </main>
  );
}

export default Home;
