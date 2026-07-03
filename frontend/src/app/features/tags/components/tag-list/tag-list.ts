import { Component, inject, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { TagsService } from '../../services/tags-service';
import { Tag } from '../../models/tag';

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
export class TagListComponent {
  public readonly displayedColumns: string[] = ['label', 'color', 'type', 'actions'];
  public readonly tagsService = inject(TagsService);

  public editTagEmitter = output<Tag>();
  public deleteTagEmitter = output<string | number>();

  public onEmitEditTag(tag: Tag): void {
    this.editTagEmitter.emit(tag);
  }

  public onEmitDeleteTag(tagId: string | number): void {
    this.deleteTagEmitter.emit(tagId);
  }
}
