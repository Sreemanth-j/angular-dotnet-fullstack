import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { WorkItem } from './work-item.model';
import { WorkItemService } from './work-item.service';

@Component({
  selector: 'app-work-item-list',
  standalone: true,
  template: `
    <section aria-labelledby="work-items-title">
      <h1 id="work-items-title">Work items</h1>
      @if (error()) {
        <p role="alert">{{ error() }}</p>
      } @else if (loading()) {
        <p>Loading work items…</p>
      } @else {
        <ul>
          @for (item of items(); track item.id) {
            <li>
              <span>{{ item.title }}</span>
              <span>{{ item.isCompleted ? 'Completed' : 'Open' }}</span>
            </li>
          }
        </ul>
      }
    </section>
  `
})
export class WorkItemListComponent implements OnInit {
  private readonly service = inject(WorkItemService);
  readonly items = signal<WorkItem[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.service.list().subscribe({
      next: items => {
        this.items.set(items);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(err.message || 'Unable to load work items.');
        this.loading.set(false);
      }
    });
  }
}
