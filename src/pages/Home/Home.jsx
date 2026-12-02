import { useLanguage } from "../../Context/context.jsx";

function Home() {
  const { t } = useLanguage();

  return (
    <div style={{ padding: 24 }}>
      <h1>{t("navHome")}</h1>
    </div>
  );
}

export default Home;
