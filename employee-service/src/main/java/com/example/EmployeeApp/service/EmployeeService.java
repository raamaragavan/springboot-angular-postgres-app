package com.example.EmployeeApp.service;

import com.example.EmployeeApp.exception.ResourceNotFoundException;
import com.example.EmployeeApp.model.Employee;
import com.example.EmployeeApp.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeService {
  private final EmployeeRepository repo;

  public EmployeeService(EmployeeRepository repo) {
    this.repo = repo;
  }

  public List<Employee> findAll() {
    return repo.findAll();
  }

  public Employee findById(Long id) {
    return repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));
  }

  @Transactional
  public Employee create(Employee employee) {
    if (employee.getEmail() != null && repo.existsByEmail(employee.getEmail())) {
      throw new IllegalArgumentException("Email already in use");
    }
    return repo.save(employee);
  }

  @Transactional
  public Employee update(Long id, Employee updated) {
    Employee existing = repo.findById(id)
      .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));

    if (updated.getFirstName() != null) existing.setFirstName(updated.getFirstName());
    if (updated.getLastName() != null) existing.setLastName(updated.getLastName());
    if (updated.getEmail() != null && !updated.getEmail().equals(existing.getEmail())) {
      if (repo.existsByEmail(updated.getEmail())) {
        throw new IllegalArgumentException("Email already in use");
      }
      existing.setEmail(updated.getEmail());
    }
    if (updated.getPosition() != null) existing.setPosition(updated.getPosition());
    if (updated.getSalary() != null) existing.setSalary(updated.getSalary());
    if (updated.getHireDate() != null) existing.setHireDate(updated.getHireDate());

    return repo.save(existing);
  }

  @Transactional
  public void delete(Long id) {
    if (!repo.existsById(id)) {
      throw new ResourceNotFoundException("Employee not found with id " + id);
    }
    repo.deleteById(id);
  }
}
