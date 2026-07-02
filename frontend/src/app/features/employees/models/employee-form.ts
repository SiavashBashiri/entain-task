import { OfficeLocation } from '../consts/office-location.const';

export interface EmployeeForm {
  firstName: string;
  lastName: string;
  office: OfficeLocation | null;
  dateOfBirth: string;
  phoneNumber: string;
  positiveTagIds: string[];
  negativeTagIds: number[];
}
