import { Component } from '@angular/core';

@Component({
  selector: 'app-modern-view',
  imports: [],
  templateUrl: './modern-view.html',
  styleUrl: './modern-view.css',
})
export class ModernView {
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
}
