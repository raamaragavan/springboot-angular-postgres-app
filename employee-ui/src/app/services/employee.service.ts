import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'http://localhost:8088/api/employees';

  constructor(private http: HttpClient) {}

  // GET /employees
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.baseUrl).pipe(
      catchError(err => this.handleError<Employee[]>('getAll', [], err))
    );
  }

  // GET /employees/:id
  getEmployee(id: string): Observable<Employee | undefined> {
    if (!id) return of(undefined);
    const url = `${this.baseUrl}/${id}`;
    return this.http.get<Employee>(url).pipe(
      catchError((err: HttpErrorResponse) => {
        // if 404 -> return undefined so caller can react gracefully
        if (err.status === 404) return of(undefined);
        return this.handleError<Employee | undefined>('getEmployee', undefined, err);
      })
    );
  }

  // Optional: search by q (json-server supports ?q=term)
  search(term: string): Observable<Employee[]> {
    if (!term.trim()) return of([]);
    const params = new HttpParams().set('q', term);
    return this.http.get<Employee[]>(this.baseUrl, { params }).pipe(
      catchError(err => this.handleError<Employee[]>('search', [], err))
    );
  }

  // Optional: create
  createEmployee(employee: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, employee).pipe(
      catchError(err => this.handleError<Employee>('create', {} as Employee, err))
    );
  }

  // Optional: update
  updateEmployee(id: number, employee: Partial<Employee>): Observable<Employee> {
    return this.http.put<Employee>(`${this.baseUrl}/${id}`, employee).pipe(
      catchError(err => this.handleError<Employee>('update', {} as Employee, err))
    );
  }

  // Optional: delete
  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(err => this.handleError<void>('delete', undefined, err))
    );
  }

  // Generic error handler: logs and returns a safe fallback
  private handleError<T>(operation = 'operation', result?: T, err?: any): Observable<T> {
    console.error(`${operation} failed:`, err);
    return of(result as T);
  }
}
