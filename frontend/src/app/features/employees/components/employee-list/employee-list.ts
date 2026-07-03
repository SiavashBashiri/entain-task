import { Component, inject, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { Employee } from '../../models/employee';
import { EmployeesService } from '../../services/employee.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    DatePipe,
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeListComponent {
  public readonly displayedColumns: string[] = [
    'firstName',
    'lastName',
    'office',
    'dateOfBirth',
    'phoneNumber',
    'actions',
  ];
  public readonly employeesService = inject(EmployeesService);
  public editEmployeeEmitter = output<Employee>();
  public deleteEmployeeEmitter = output<string>();

  public onPageChange(event: PageEvent): void {
    this.employeesService.setPagination(event.pageIndex + 1, event.pageSize);
  }

  public onEmitEditEmployee(employee: Employee): void {
    this.editEmployeeEmitter.emit(employee);
  }

  public onDeleteEmployee(employee: Employee): void {
    this.deleteEmployeeEmitter.emit(employee.id);
  }
}
