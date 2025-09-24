import { Component } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrl: './employee-detail.component.scss'
})
export class EmployeeDetailComponent {
 employee?: Employee;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') as string
    if (!id) {
      this.router.navigate(['/employees']);
      return;
    }
    this.employeeService.getEmployee(id).subscribe(e => {
      if (!e) {
        // not found -> go back to list
        this.router.navigate(['/employees']);
      } else {
        this.employee = e;
      }
    });
  }

  goBack() {
    this.router.navigate(['/employees']);
  }
}
