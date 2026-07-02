import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TagType } from '../../../tags/consts/tag-type.const';
import { Tag } from '../../../tags/models/tag';

import { EmployeeDialog } from './employee-dialog';

describe('EmployeeDialog', () => {
  let component: EmployeeDialog;
  let fixture: ComponentFixture<EmployeeDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDialog, HttpClientTestingModule],
      providers: [
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
        { provide: MAT_DIALOG_DATA, useValue: null },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add selected positive and negative tags to the form model', () => {
    const positiveTag = {
      id: 'tag-1',
      label: 'Leadership',
      color: 'primary',
      type: TagType.POSITIVE,
    } as Tag;

    const negativeTag = {
      id: 2,
      label: 'Needs follow-up',
      color: 'warn',
      type: TagType.NEGATIVE,
    } as Tag;

    component.onSelectPositiveTag(positiveTag);
    component.onSelectNegativeTag(negativeTag);

    expect(component.employeeModel().positiveTagIds).toEqual(['tag-1']);
    expect(component.employeeModel().negativeTagIds).toEqual([2]);
  });
});
