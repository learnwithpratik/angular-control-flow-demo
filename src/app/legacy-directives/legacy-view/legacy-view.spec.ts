import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegacyView } from './legacy-view';

describe('LegacyView', () => {
  let component: LegacyView;
  let fixture: ComponentFixture<LegacyView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegacyView],
    }).compileComponents();

    fixture = TestBed.createComponent(LegacyView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
