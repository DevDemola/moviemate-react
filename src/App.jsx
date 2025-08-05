import TopTrending from "./components/TopTrending/TopTrending";
import TopRating from "./components/toprating/toprating";
import Movies from "./components/moviesection/moviesection";
import TVSeries from "./components/Tvseries/Tvseries";
import Hero from "./components/Hero/Hero";

const App = () => {
  return (
    <>
      <Hero />
      <TopTrending />
      <Movies />
      <TopRating />
      <TVSeries />
    </>
  );
};

export default App;
