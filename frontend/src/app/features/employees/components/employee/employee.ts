import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeesService } from '../../services/employee.service';
import { EmployeeDialog } from '../employee-dialog/employee-dialog';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-employee',
  imports: [EmployeeList, MatButtonModule, MatSnackBarModule],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly employeesService = inject(EmployeesService);
  private readonly durationInSeconds = 5;

  public onOpenAddEmployeeDialog(): void {
    const dialogRef = this.dialog.open(EmployeeDialog, {
      width: '700px',
      disableClose: true,
      data: null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.employeesService.employees.reload();
        this.openSnackBar('The Employee added successfully!');
      }
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, '', {
      duration: this.durationInSeconds * 1000,
    });
  }
}
