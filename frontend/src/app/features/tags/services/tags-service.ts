import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiEndpoints } from '../../../core/consts/api-endpoints';
import { Tag } from '../models/tag';

@Service()
export class TagsService {
  public readonly data = computed(() => this.tags.value() ?? []);

  private readonly api = ApiEndpoints.tags;
  private readonly http = inject(HttpClient);

  public readonly tags = httpResource<Tag[]>(() => ({
    url: this.api,
    method: 'GET',
  }));

  public create(tag: Partial<Tag>): Observable<Tag> {
    return this.http.post<Tag>(this.api, tag);
  }

  public update(id: string | number, tag: Partial<Tag>): Observable<Tag> {
    return this.http.patch<Tag>(`${this.api}/${id}`, tag);
  }

  public delete(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  public details(id: string): Observable<Tag> {
    return this.http.get<Tag>(`${this.api}/${id}`);
  }
}
