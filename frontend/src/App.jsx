
import { useState, useEffect } from "react";
import { getDoctors } from "./services/api";
import DoctorCard from "./components/DoctorCard";
import DoctorDetails from "./pages/DoctorDetails.jsx";
import Appointment from "./pages/Appointment";
import Register from "./pages/Register";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showAppointment, setShowAppointment] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // Fetch doctors from Spring Boot backend
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (error) {
        setApiError("Unable to load doctors. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Search doctors
  const filteredDoctors = doctors.filter((doctor) =>
    (doctor.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (doctor.specialization || "").toLowerCase().includes(search.toLowerCase()) ||
    (doctor.location || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <nav className="navbar">
        <h2>🏥 MediFind</h2>

        <div>
          <a href="#home" onClick={() => setSelectedDoctor(null)}>
            Home
          </a>

          <a href="#doctors" onClick={() => setSelectedDoctor(null)}>
            Doctors
          </a>

          <a href="#about">About</a>

          <button
            onClick={() => {
              setSelectedDoctor(null);
              setShowAppointment(false);
              setShowLogin(false);
              setShowRegister(true);
            }}
          >
            Register
          </button>

          <button
            onClick={() => {
              setSelectedDoctor(null);
              setShowAppointment(false);
              setShowRegister(false);
              setShowLogin(true);
            }}
          >
            Login
          </button>
        </div>
      </nav>

      {showRegister ? (
        <Register
          onLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      ) : showLogin ? (
        <Login
          onRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
          onLoginSuccess={() => setShowLogin(false)}
        />
      ) : selectedDoctor ? (
        showAppointment ? (
          <Appointment
            doctor={selectedDoctor}
            onBack={() => setShowAppointment(false)}
          />
        ) : (
          <DoctorDetails
            doctor={selectedDoctor}
            onBack={() => setSelectedDoctor(null)}
            onBook={() => setShowAppointment(true)}
          />
        )
      ) : (
        <>
          <section className="hero" id="home">
            <h1>Find the Right Doctor for Your Health</h1>

            <p>
              Search doctors by name, specialization or location.
            </p>

            <input
              type="text"
              placeholder="Search doctors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </section>

          <section className="doctors-section" id="doctors">
            <h2>Available Doctors</h2>

            <div className="doctor-container">
              {loading ? (
                <p>Loading doctors...</p>
              ) : apiError ? (
                <p>{apiError}</p>
              ) : filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <DoctorCard
                    key={doctor.id}
                    doctor={doctor}
                    onViewDetails={setSelectedDoctor}
                  />
                ))
              ) : (
                <p>No doctors found.</p>
              )}
            </div>
          </section>

          <footer id="about">
            <p>© 2026 MediFind - Hospital Doctor Directory</p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
