import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookUploadDetailComponent } from './book-upload-detail.component';

describe('BookUploadDetailComponent', () => {
  let component: BookUploadDetailComponent;
  let fixture: ComponentFixture<BookUploadDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookUploadDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookUploadDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
