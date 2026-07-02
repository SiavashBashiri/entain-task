import { Component, inject, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TagType } from '../../consts/tag-type.const';
import { Tag } from '../../models/tag';
import { TagsService } from '../../services/tags-service';

interface TagFormModel {
  label: string;
  color: string;
  type: TagType;
}

@Component({
  selector: 'app-tag-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormField,
  ],
  templateUrl: './tag-dialog.html',
  styleUrl: './tag-dialog.scss',
})
export class TagDialog {
  private readonly tagsService = inject(TagsService);
  private readonly dialogRef = inject(MatDialogRef<TagDialog>);
  private readonly snackBar = inject(MatSnackBar);

  public readonly tagModel = signal<TagFormModel>(this.createInitialTagModel());
  public readonly tagForm = form(this.tagModel, (schemaPath) => {
    required(schemaPath.label, { message: 'label is required' });
    required(schemaPath.color, { message: 'color is required' });
    required(schemaPath.type, { message: 'type is required' });
  });

  public onSubmit(): void {
    if (this.tagForm().invalid()) {
      return;
    }

    const formValue = this.tagForm().value() as TagFormModel;
    const payload: Partial<Tag> = {
      label: formValue.label.trim(),
      color: formValue.color.trim(),
      type: formValue.type,
    };

    this.tagsService.create(payload).subscribe(() => {
      this.tagsService.tags.reload();
      this.snackBar.open('Tag created successfully!', '', { duration: 3000 });
      this.dialogRef.close(true);
    });
  }

  public onCancel(): void {
    this.dialogRef.close(false);
  }

  private createInitialTagModel(): TagFormModel {
    return {
      label: '',
      color: '',
      type: TagType.POSITIVE,
    };
  }
}
