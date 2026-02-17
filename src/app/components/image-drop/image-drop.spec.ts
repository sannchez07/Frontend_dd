import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageDrop } from './image-drop';

describe('ImageDrop', () => {
  let component: ImageDrop;
  let fixture: ComponentFixture<ImageDrop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageDrop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageDrop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
