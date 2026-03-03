import './Home.css';

// Home component displays the landing page with hero video and introduction
const Home = () => {
  return (
    <div className="page">
      <div className="home-hero">
        <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay content displayed on top of video */}
      <div className="hero-content">
        <h1>Welcome to FlowerPlant!</h1>
        <p>Your go-to community for plant enthusiasts, gardeners, and beginners looking to learn about plant care.</p>
        <p>Explore our plant care guides and let's learn together the basics of plant care for a greener, healthier 
          and sustainable way of leaving.</p>

        <h1>Here is a short plant guide to get you started for making your own guide:</h1>
        <h2>Polyscias fruticosa (Ming Aralia)</h2>
          <p>Common name: Ming Aralia</p>
          <p>Scientific name: Polyscias fruticosa</p>
          <p>Light: Bright, indirect</p>
          <p>Watering: Keep lightly moist; dislikes overwatering</p>
          <p>Soil: Well‑draining, airy mix</p>
          <p>Difficulty: Intermediate (sensitive to changes)</p>

        <h2>Syngonium podophyllum</h2>
          <p>Common name: Arrowhead Plant</p>
          <p>Scientific name: Syngonium podophyllum</p>
          <p>Light: Medium to bright, indirect</p>
          <p>Watering: Water when top 2–3 cm dry</p>
          <p>Soil: Rich, well‑draining potting mix</p>
          <p>Difficulty: Beginner</p>

        <h2>Monstera obliqua</h2>
          <p>Common name: Monstera Obliqua</p>
          <p>Scientific name: Monstera obliqua</p>
          <p>Light: Bright, indirect; very sensitive to direct sun</p>
          <p>Watering: Keep evenly moist; never let it fully dry or sit in water</p>
          <p>Soil: Extremely airy aroid mix (bark, perlite, coco coir)</p>
          <p>Difficulty: Expert — requires high humidity, warmth, and very stable conditions</p>
      </div>
      </div>
    </div>
  );
};

export default Home;