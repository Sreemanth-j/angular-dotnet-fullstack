import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WorkItem {
  id: number;
  title: string;
  isComplete: boolean;
}

@Injectable({ providedIn: 'root' })
export class WorkItemsApiService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = '/api/workitems';

  getAll(): Observable<WorkItem[]> {
    return this.http.get<WorkItem[]>(this.endpoint);
  }

  create(title: string): Observable<WorkItem> {
    return this.http.post<WorkItem>(this.endpoint, { title });
  }
}
