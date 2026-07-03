import { Component, inject } from '@angular/core';
import { TagListComponent } from '../tag-list/tag-list';
import { MatDialog } from '@angular/material/dialog';
import { TagDialogComponent } from '../tag-dialog/tag-dialog';
import { Tag } from '../../models/tag';
import { MatButtonModule } from '@angular/material/button';
import { TagsService } from '../../services/tags-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmDeleteDialog } from '../../../../shared/components/confirm-delete-dialog/confirm-delete-dialog';

@Component({
  selector: 'app-tag',
  imports: [TagListComponent, MatButtonModule],
  templateUrl: './tag.html',
  styleUrl: './tag.scss',
})
export class TagComponent {
  private readonly dialog = inject(MatDialog);
  private readonly tagsService = inject(TagsService);
  private readonly snackBar = inject(MatSnackBar);

  public onOpenAddTagDialog(): void {
    this.openDialog();
  }

  public openEditTagDialog(tag: Tag): void {
    this.openDialog(tag);
  }

  public openDeleteTagDialog(tagId: string | number): void {
    const dialogRef = this.dialog.open(ConfirmDeleteDialog, {
      width: '400px',
      autoFocus: false,
      data: { title: 'Tag' },
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;
      this.deleteTag(tagId);
    });
  }

  private deleteTag(tagId: string | number): void {
    this.tagsService.delete(tagId).subscribe(() => {
      this.tagsService.tags.reload();
      this.openSnackBar('The Tag deleted successfully!');
    });
  }

  private openDialog(tag?: Tag): void {
    this.dialog.open(TagDialogComponent, {
      width: '400px',
      autoFocus: false,
      data: tag,
    });
  }

  private openSnackBar(message: string): void {
    this.snackBar.open(message, '', {
      duration: 5000,
    });
  }
}
