
package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Doctor;
import com.example.demo.Repository.DoctorRepository;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepo;

    public DoctorService(DoctorRepository doctorRepo) {
        this.doctorRepo = doctorRepo;
    }

    
    public List<Doctor> getAllDoctors() {
        return doctorRepo.findAll();
    }

    public Optional<Doctor> getDoctorById(Long id) {
        return doctorRepo.findById(id);
    }


    public Doctor addDoctor(Doctor doctor) {
        return doctorRepo.save(doctor);
    }


    public Optional<Doctor> updateDoctor(Long id, Doctor newData) {
        return doctorRepo.findById(id).map(existing -> {
            existing.setName(newData.getName());
            existing.setSpecialization(newData.getSpecialization());
            existing.setPhone(newData.getPhone());
            existing.setAvailableDays(newData.getAvailableDays());

            return doctorRepo.save(existing);
        });
    }

    public boolean deleteDoctor(Long id) {
        if (!doctorRepo.existsById(id)) {
            return false;
        }

        doctorRepo.deleteById(id);
        return true;
    }
}
