import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Employee } from '../../models/employee';
import { EmployeesService } from '../../services/employee.service';
import { EmployeeDialog } from '../employee-dialog/employee-dialog';
import { ConfirmDeleteDialog } from '../confirm-delete-dialog/confirm-delete-dialog';

@Component({
  selector: 'app-employee-list',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList {
  public readonly displayedColumns: string[] = [
    'firstName',
    'lastName',
    'office',
    'dateOfBirth',
    'phoneNumber',
    'actions',
  ];
  public readonly employeesService = inject(EmployeesService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly durationInSeconds = 5;

  public onPageChange(event: PageEvent): void {
    this.employeesService.setPagination(event.pageIndex + 1, event.pageSize);
  }

  public onEditEmployee(employee: Employee): void {
    const dialogRef = this.dialog.open(EmployeeDialog, {
      width: '700px',
      disableClose: true,
      data: employee,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.employeesService.employees.reload();
        this.openSnackBar('The Employee updated successfully!');
      }
    });
  }

  public onDeleteEmployee(employee: Employee): void {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '420px',
      disableClose: true,
      data: employee,
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }

      this.employeesService.delete(employee.id).subscribe(() => {
        this.employeesService.employees.reload();
        this.openSnackBar('The Employee deleted successfully!');
      });
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, '', {
      duration: this.durationInSeconds * 1000,
    });
  }
}
