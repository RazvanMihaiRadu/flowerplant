import './Home.css';

const About = () => {
  return (
    <div className="home-hero">
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/watering video.mp4" type="video/mp4" />
      </video>

      <div className="hero-content">
        <h1>About FlowerPlant</h1>
        <p>FlowerPlant is a community for people interested in indoor and outdoor gardening, plant care, and sustainability.</p>
        <p>Our mission is to provide accessible plant care resources to everyone who doesn't know where to start from.</p>
        <p>Whether you're a seasoned gardener or just starting out, we have something for you. Let us be part of your plant journey!</p>
      </div>
    </div>
  );
};

export default About;