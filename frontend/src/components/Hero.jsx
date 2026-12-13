
function Hero({ search, setSearch }) {
  return (
    <section className="hero" id="home">
      <h1>Find the Right Doctor for Your Health</h1>
      <p>Search doctors by name, specialization or location.</p>

      <input
        type="text"
        placeholder="Search doctors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </section>
  );
}

export default Hero;
