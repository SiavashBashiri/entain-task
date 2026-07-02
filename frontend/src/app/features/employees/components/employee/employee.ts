import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeDialog } from '../employee-dialog/employee-dialog';
import { EmployeeList } from '../employee-list/employee-list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee',
  imports: [EmployeeList, MatButtonModule, MatSnackBarModule],
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})
export class Employee {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly durationInSeconds = 5;

  public onOpenAddEmployeeDialog(): void {
    const dialogRef = this.dialog.open(EmployeeDialog, {
      width: '700px',
      disableClose: true,
      data: Employee || null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.openSnackBar();
    });
  }

  private openSnackBar(): void {
    this.snackBar.open('The Employee is added successfully!', '', {
      duration: this.durationInSeconds * 1000,
    });
  }
}
