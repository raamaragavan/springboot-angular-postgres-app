import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { switchMap, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  templateUrl:'employee-form.component.html',
  styleUrl: './employee-form.component.scss'
})
export class EmployeeFormComponent implements OnInit {
  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    position: ['', [Validators.required]],
    salary: ['', [Validators.required,Validators.minLength(2)]],
    email: ['', [Validators.email]],
    hireDate: ['', [Validators.required]]
  });

  saving = false;
  error: string | null = null;
  isEdit = false;
  employeeId?: number;

  constructor(
    private fb: FormBuilder,
    private svc: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If there's an id param -> edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.employeeId = Number(id);
      // load employee and patch form
      this.svc.getEmployee(id).pipe(
        catchError(err => {
          this.error = 'Failed to load employee';
          return of(null);
        })
      ).subscribe(emp => {
        if (emp) {
          this.form.patchValue({
            firstName: emp.firstName ?? '',
            lastName: emp.lastName ?? '',
            position: emp.position ?? '',
            salary: emp.salary ?? '',
            email: emp.email ?? '',
            hireDate: emp.hireDate ?? ''
          });
        }
      });
    } else {
      this.isEdit = false;
    }
  }

  get firstName() { return this.form.get('firstName')!; }
  get lastName() { return this.form.get('lastName')!; }
  get position() { return this.form.get('position')!; }
  get salary() { return this.form.get('salary')!; }
  get email() { return this.form.get('email')!; }
  get hireDate() { return this.form.get('hireDate')!; }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.error = null;
    const payload = this.form.value as any;

    if (this.isEdit && this.employeeId != null) {
      this.svc.updateEmployee(this.employeeId, payload).subscribe({
        next: updated => {
          this.saving = false;
          // navigate to detail or list
           this.router.navigate(['/employees']);
        },
        error: err => {
          console.error(err);
          this.saving = false;
          this.error = 'Failed to save employee. Try again.';
        }
      });
    } else {
      // create
      this.svc.createEmployee(payload).subscribe({
        next: created => {
          this.saving = false;
          this.router.navigate(['/employees']);
        },
        error: err => {
          console.error(err);
          this.saving = false;
          this.error = 'Failed to create employee. Try again.';
        }
      });
    }
  }
}
