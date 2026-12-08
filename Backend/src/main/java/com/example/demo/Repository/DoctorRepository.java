
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Modal.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

}
