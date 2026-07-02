import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiEndpoints } from '../../../core/consts/api-endpoints';
import { ListResponse } from '../../../shared/models/list-response';
import { OfficeLocation } from '../consts/office-location.const';
import { CreateEmployeeRequest } from '../models/create-employee-request';
import { Employee } from '../models/employee';

@Service()
export class EmployeesService {
  public readonly data = computed(() => this.employees.value()?.data ?? []);
  public readonly meta = computed(() => this.employees.value()?.meta);

  private readonly api = ApiEndpoints.employees;
  private readonly http = inject(HttpClient);
  private readonly office = signal<OfficeLocation | null>(null);
  private readonly search = signal('');
  private readonly page = signal(1);
  private readonly limit = signal(8);

  public readonly employees = httpResource<ListResponse<Employee[]>>(() => ({
    url: this.api,
    method: 'GET',
    params: {
      page: this.page(),
      limit: this.limit(),
      ...(this.search() ? { search: this.search() } : {}),
      ...(this.office() ? { office: this.office()! } : {}),
    },
  }));

  public create(employee: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>(this.api, employee);
  }

  public update(id: string, employee: Partial<CreateEmployeeRequest>): Observable<Employee> {
    return this.http.patch<Employee>(`${this.api}/${id}`, employee);
  }

  public delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  public details(id: string): Observable<Employee> {
    return this.http.get<Employee>(`${this.api}/${id}`);
  }

  public setSearch(value: string): void {
    this.search.set(value);
    this.page.set(1);
  }

  public publicsetOffice(value: OfficeLocation | null): void {
    this.office.set(value);
    this.page.set(1);
  }

  public setPagination(page: number, limit: number): void {
    this.page.set(page);
    this.limit.set(limit);
  }
}
