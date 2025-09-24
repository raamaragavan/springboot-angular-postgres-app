import { Component } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.scss'
})
export class EmployeesComponent {
employees$: Observable<Employee[]>;

  constructor(private svc: EmployeeService, private router: Router) {
    this.employees$ = this.svc.getEmployees();
  }

  delete(e: Employee) {
    const confirmed = confirm(`Delete ${e.firstName}-${e.lastName}?`);
    if (!confirmed) return;

    this.svc.deleteEmployee(e.id).subscribe({
      next: () => {
        // refresh list — simplest: reassign observable (could switch to authored state management)
        this.employees$ = this.svc.getEmployees();
      },
      error: err => {
        console.error(err);
        alert('Failed to delete employee.');
      }
    });
  }
}
