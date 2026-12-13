import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModernView } from './modern-view';

describe('ModernView', () => {
  let component: ModernView;
  let fixture: ComponentFixture<ModernView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModernView],
    }).compileComponents();

    fixture = TestBed.createComponent(ModernView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
