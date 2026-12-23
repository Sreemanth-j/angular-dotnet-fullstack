import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateWorkItemRequest, WorkItem } from './work-item.model';

@Injectable({ providedIn: 'root' })
export class WorkItemService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/work-items';

  list(): Observable<WorkItem[]> {
    return this.http.get<WorkItem[]>(this.apiUrl);
  }

  create(request: CreateWorkItemRequest): Observable<WorkItem> {
    return this.http.post<WorkItem>(this.apiUrl, request);
  }

  complete(id: string): Observable<WorkItem> {
    return this.http.patch<WorkItem>(`${this.apiUrl}/${id}/complete`, {});
  }
}
