import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Tag } from '../../models/tag';
import { TagsService } from '../../services/tags-service';
import { ConfirmDeleteDialog } from '../confirm-delete-dialog/confirm-delete-dialog';
import { TagDialog } from '../tag-dialog/tag-dialog';

@Component({
  selector: 'app-tag-list',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './tag-list.html',
  styleUrl: './tag-list.scss',
})
export class TagList {
  public readonly displayedColumns: string[] = ['label', 'color', 'type', 'actions'];
  public readonly tagsService = inject(TagsService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  public openCreateDialog(): void {
    this.openDialog();
  }

  public openEditDialog(tag: Tag): void {
    this.openDialog(tag);
  }

  private openDialog(tag?: Tag): void {
    this.dialog.open(TagDialog, {
      width: '420px',
      autoFocus: false,
      data: tag,
    });
  }

  public onDeleteTag(tag: Tag): void {
    const tagId = tag.id;

    if (tagId === undefined || tagId === null) {
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '420px',
      disableClose: true,
      data: tag,
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }

      this.tagsService.delete(tagId).subscribe(() => {
        this.tagsService.tags.reload();
        this.snackBar.open('Tag deleted successfully!', '', { duration: 3000 });
      });
    });
  }
}
