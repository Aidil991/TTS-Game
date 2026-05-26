import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuLevelPage } from './menu-level.page';

describe('MenuLevelPage', () => {
  let component: MenuLevelPage;
  let fixture: ComponentFixture<MenuLevelPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuLevelPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
