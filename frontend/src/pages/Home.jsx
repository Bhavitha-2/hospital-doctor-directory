import Hero from "../components/Hero";
import DoctorCard from "../components/DoctorCard";
import Footer from "../components/Footer";

function Home({ doctors, search, setSearch, onViewDetails }) {
  return (
    <>
      <Hero search={search} setSearch={setSearch} />

      <section className="doctors-section" id="doctors">
        <h2>Available Doctors</h2>

        <div className="doctor-container">
          {doctors.length > 0 ? (
            doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onViewDetails={onViewDetails}
              />
            ))
          ) : (
            <p>No doctors found.</p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
