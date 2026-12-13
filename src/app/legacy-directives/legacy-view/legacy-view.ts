import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-view',
  imports: [CommonModule],
  templateUrl: './legacy-view.html',
  styleUrl: './legacy-view.css',
})
export class LegacyView {
  role = 'student';
  status = 'idle';
  showExtraInfo = false;

  topics = [
    { id: 1, name: 'Interpolation & Binding', level: 'Basic' },
    { id: 2, name: 'Routing & Components', level: 'Basic' },
    { id: 3, name: 'Control Flow Blocks', level: 'Intermediate' },
  ];

  changeRole(newRole: string) {
    this.role = newRole;
  }

  changeStatus(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.status = selectElement.value;
  }

  toggleExtraInfo() {
    this.showExtraInfo = !this.showExtraInfo;
  }

  clearTopics() {
    this.topics = [];
  }

  restoreTopics() {
    this.topics = [
      { id: 1, name: 'Interpolation & Binding', level: 'Basic' },
      { id: 2, name: 'Routing & Components', level: 'Basic' },
      { id: 3, name: 'Control Flow Blocks', level: 'Intermediate' },
    ];
  }

  trackByTopicId(index: number, item: { id: number; name: string; level: string }) {
    return item.id;
  }
}
