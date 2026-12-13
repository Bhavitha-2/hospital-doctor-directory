package com.medifind.service;

import com.medifind.entity.Doctor;
import com.medifind.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    // Get all doctors
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // Get doctor by ID
    public Optional<Doctor> getDoctorById(Long id) {
        return doctorRepository.findById(id);
    }

    // Add a new doctor
    public Doctor addDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    // Update doctor details
    public Doctor updateDoctor(Long id, Doctor updatedDoctor) {
        Doctor existingDoctor = doctorRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Doctor not found with ID: " + id));

        existingDoctor.setName(updatedDoctor.getName());
        existingDoctor.setSpecialization(updatedDoctor.getSpecialization());
        existingDoctor.setExperience(updatedDoctor.getExperience());
        existingDoctor.setHospital(updatedDoctor.getHospital());
        existingDoctor.setLocation(updatedDoctor.getLocation());
        existingDoctor.setQualification(updatedDoctor.getQualification());
        existingDoctor.setImageUrl(updatedDoctor.getImageUrl());
        existingDoctor.setConsultationFee(updatedDoctor.getConsultationFee());
        existingDoctor.setRating(updatedDoctor.getRating());

        return doctorRepository.save(existingDoctor);
    }

    // Delete doctor
    public void deleteDoctor(Long id) {
        if (!doctorRepository.existsById(id)) {
            throw new RuntimeException("Doctor not found with ID: " + id);
        }

        doctorRepository.deleteById(id);
    }

    // Search doctors by name
    public List<Doctor> searchByName(String name) {
        return doctorRepository.findByNameContainingIgnoreCase(name);
    }

    // Search doctors by specialization
    public List<Doctor> searchBySpecialization(String specialization) {
        return doctorRepository.findBySpecializationContainingIgnoreCase(specialization);
    }

    // Search doctors by location
    public List<Doctor> searchByLocation(String location) {
        return doctorRepository.findByLocationContainingIgnoreCase(location);
    }
}

