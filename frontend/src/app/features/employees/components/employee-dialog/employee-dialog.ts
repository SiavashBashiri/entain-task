import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TagType } from '../../../tags/consts/tag-type.const';
import { Tag } from '../../../tags/models/tag';
import { TagsService } from '../../../tags/services/tags-service';
import { OfficeLocation } from '../../consts/office-location.const';
import { CreateEmployeeRequest } from '../../models/create-employee-request';
import { Employee } from '../../models/employee';
import { EmployeeForm } from '../../models/employee-form';
import { EmployeesService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-dialog',
  imports: [
    FormField,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatChipsModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './employee-dialog.html',
  styleUrl: './employee-dialog.scss',
})
export class EmployeeDialog {
  public readonly employee = inject<Employee | null>(MAT_DIALOG_DATA, {
    optional: true,
  });
  public readonly tagsService = inject(TagsService);
  private readonly employeesService = inject(EmployeesService);
  public readonly employeeModel = signal<EmployeeForm>(this.createInitialEmployeeModel());
  public readonly isEditMode = computed(() => Boolean(this.employee?.id));

  public readonly employeeForm = form(this.employeeModel, (schemaPath) => {
    required(schemaPath.firstName, { message: 'first name is required' });
    required(schemaPath.lastName, { message: 'last name is required' });
    required(schemaPath.phoneNumber, { message: 'phone number is required' });
    required(schemaPath.office, { message: 'office location is required' });
    required(schemaPath.dateOfBirth, { message: 'date of birth is required' });
  });

  public readonly officeLocations = signal<OfficeLocation[]>(Object.values(OfficeLocation));
  public readonly positiveTagFilter = signal('');
  public readonly negativeTagFilter = signal('');
  public readonly availableTags = computed(() => this.tagsService.data() ?? []);
  public readonly availablePositiveTags = computed(() =>
    this.availableTags().filter((tag) => tag.type === TagType.POSITIVE),
  );
  public readonly availableNegativeTags = computed(() =>
    this.availableTags().filter((tag) => tag.type === TagType.NEGATIVE),
  );
  public readonly selectedPositiveTags = computed(() =>
    this.getSelectedTags(this.availablePositiveTags(), this.employeeModel().positiveTagIds),
  );
  public readonly selectedNegativeTags = computed(() =>
    this.getSelectedTags(this.availableNegativeTags(), this.employeeModel().negativeTagIds),
  );
  public readonly filteredPositiveTags = computed(() =>
    this.getFilteredTags(
      this.availablePositiveTags(),
      this.employeeModel().positiveTagIds,
      this.positiveTagFilter(),
    ),
  );
  public readonly filteredNegativeTags = computed(() =>
    this.getFilteredTags(
      this.availableNegativeTags(),
      this.employeeModel().negativeTagIds,
      this.negativeTagFilter(),
    ),
  );

  private readonly dialogRef = inject(MatDialogRef<EmployeeDialog>);

  public onSubmit(event: Event): void {
    event.preventDefault();

    if (this.employeeForm().invalid()) {
      return;
    }

    const formValue = this.employeeForm().value() as EmployeeForm;
    const payload: CreateEmployeeRequest = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      office: formValue.office as OfficeLocation,
      dateOfBirth: formValue.dateOfBirth,
      phoneNumber: formValue.phoneNumber,
      positiveTagIds: formValue.positiveTagIds,
      negativeTagIds: formValue.negativeTagIds,
    };

    const request$ = this.isEditMode()
      ? this.employeesService.update(this.employee!.id, payload)
      : this.employeesService.create(payload);

    request$.subscribe({
      next: () => this.dialogRef.close(payload),
      error: () => this.dialogRef.close(),
    });
  }

  public onCancel(): void {
    this.dialogRef.close();
  }

  public onSelectPositiveTag(tag: Tag): void {
    if (!tag.id) {
      return;
    }

    const tagId = String(tag.id);

    this.employeeModel.update((model) => ({
      ...model,
      positiveTagIds: this.addTagId(model.positiveTagIds, tagId),
    }));
    this.positiveTagFilter.set('');
  }

  public onSelectNegativeTag(tag: Tag): void {
    const tagId = Number(tag.id);

    if (!Number.isFinite(tagId)) {
      return;
    }

    this.employeeModel.update((model) => ({
      ...model,
      negativeTagIds: this.addTagId(model.negativeTagIds, tagId),
    }));
    this.negativeTagFilter.set('');
  }

  public onRemovePositiveTag(tagId: string): void {
    this.employeeModel.update((model) => ({
      ...model,
      positiveTagIds: this.removeTagId(model.positiveTagIds, tagId),
    }));
  }

  public onRemoveNegativeTag(tagId: number): void {
    this.employeeModel.update((model) => ({
      ...model,
      negativeTagIds: this.removeTagId(model.negativeTagIds, tagId),
    }));
  }

  public onRemovePositiveChip(tag: Tag): void {
    if (typeof tag.id === 'string') {
      this.onRemovePositiveTag(tag.id);
    }
  }

  public onRemoveNegativeChip(tag: Tag): void {
    if (typeof tag.id === 'number') {
      this.onRemoveNegativeTag(tag.id);
    }
  }

  private addTagId<T extends string | number>(tagIds: T[], tagId: T): T[] {
    return tagIds.includes(tagId) ? tagIds : [...tagIds, tagId];
  }

  private removeTagId<T extends string | number>(tagIds: T[], tagId: T): T[] {
    return tagIds.filter((id) => id !== tagId);
  }

  private getSelectedTags(tags: Tag[], selectedTagIds: Array<string | number>): Tag[] {
    return tags.filter((tag) => selectedTagIds.includes(tag.id as string | number));
  }

  private getFilteredTags(
    tags: Tag[],
    selectedTagIds: Array<string | number>,
    query: string,
  ): Tag[] {
    const normalizedQuery = query.trim().toLowerCase();

    return tags.filter((tag) => {
      const isAlreadySelected = selectedTagIds.includes(tag.id as string | number);
      const matchesQuery = !normalizedQuery || tag.label.toLowerCase().includes(normalizedQuery);

      return !isAlreadySelected && matchesQuery;
    });
  }

  private createInitialEmployeeModel(): EmployeeForm {
    return {
      firstName: this.employee?.firstName ?? '',
      lastName: this.employee?.lastName ?? '',
      office: this.employee?.office ?? null,
      dateOfBirth: this.employee?.dateOfBirth ?? '',
      phoneNumber: this.employee?.phoneNumber ?? '',
      positiveTagIds: this.employee?.positiveTagIds ?? [],
      negativeTagIds: this.employee?.negativeTagIds ?? [],
    };
  }
}
