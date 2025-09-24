package com.example.EmployeeApp.controller;

import com.example.EmployeeApp.model.Employee;
import com.example.EmployeeApp.service.EmployeeService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

  private final EmployeeService service;

  public EmployeeController(EmployeeService service) {
    this.service = service;
  }
  
  @GetMapping("/ping")
  public Map<String, String> ping() {
      return Map.of("status", "ok");
  }

  // Create
  @PostMapping
  public ResponseEntity<Employee> createEmployee(@RequestBody Employee employee) {
    Employee saved = service.create(employee);
    return ResponseEntity.created(URI.create("/api/employees/" + saved.getId())).body(saved);
  }

  // Read all
  @GetMapping
  public ResponseEntity<List<Employee>> getAll() {
    return ResponseEntity.ok(service.findAll());
  }

  // Read one
  @GetMapping("/{id}")
  public ResponseEntity<Employee> getById(@PathVariable Long id) {
    return ResponseEntity.ok(service.findById(id));
  }

  // Update (full or partial — accepts fields to change)
  @PutMapping("/{id}")
  public ResponseEntity<Employee> update(@PathVariable Long id, @RequestBody Employee employee) {
    Employee updated = service.update(id, employee);
    return ResponseEntity.ok(updated);
  }

  // Delete
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    service.delete(id);
    return ResponseEntity.noContent().build();
  }
}
