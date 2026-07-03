import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeesService } from '../../services/employee.service';
import { EmployeeDialogComponent } from '../employee-dialog/employee-dialog';
import { EmployeeListComponent } from '../employee-list/employee-list';
import { Employee } from '../../models/employee';
import { ConfirmDeleteDialog } from '../../../../shared/components/confirm-delete-dialog/confirm-delete-dialog';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-employee',
  imports: [EmployeeListComponent, MatButtonModule, MatSnackBarModule],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class EmployeeComponent {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly employeesService = inject(EmployeesService);

  public onOpenAddEditDialog(employee?: Employee): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '400px',
      autoFocus: false,
      data: employee ?? undefined,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.employeesService.employees.reload();
        this.openSnackBar(
          employee ? 'The Employee updated successfully!' : 'The Employee added successfully!',
        );
      }
    });
  }

  public openDeleteEmployeeDialog(employeeId: string): void {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '400px',
      autoFocus: false,
      data: { title: 'Employee' },
    });
    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;
      this.deleteEmployee(employeeId);
    });
  }

  private deleteEmployee(employeeId: string): void {
    this.employeesService.delete(employeeId).subscribe(() => {
      this.employeesService.employees.reload();
      this.openSnackBar('The Employee deleted successfully!');
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, '', {
      duration: 5000,
    });
  }
}
