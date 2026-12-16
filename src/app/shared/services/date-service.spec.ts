import { TestBed } from '@angular/core/testing';

import { DateService } from './date-service';

describe('DateService', () => {
  let service: DateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the current month year', () => {
    const mockDate = new Date(2024, 5, 15); // June 15, 2024
    service['currentMonthYear'] = {
      month: mockDate.toLocaleString('default', { month: 'long' }),
      year: mockDate.getFullYear(),
      date: mockDate,
      monthNumber: mockDate.getMonth() + 1,
      numberOfDays: new Date(mockDate.getFullYear(), mockDate.getMonth() + 1, 0).getDate(),
    };

    const currentMonthYear = service.getNewCurrentMonthYear(0);

    expect(currentMonthYear.month).toBe('June');  
    expect(currentMonthYear.year).toBe(2024);
    expect(currentMonthYear.monthNumber).toBe(6);
    expect(currentMonthYear.numberOfDays).toBe(30);
  
  });

  it('should return the correct month year after incrementing months', () => {
    const mockDate = new Date(2024, 5, 15);
    service['currentMonthYear'] = {
      month: mockDate.toLocaleString('default', { month: 'long' }),
      year: mockDate.getFullYear(),
      date: mockDate,
      monthNumber: mockDate.getMonth() + 1,
      numberOfDays: new Date(mockDate.getFullYear(), mockDate.getMonth() + 1, 0).getDate(),
    };    

    const newMonthYear = service.getNewCurrentMonthYear(2); // Increment by 2 months

    expect(newMonthYear.month).toBe('August');  
    expect(newMonthYear.year).toBe(2024);
    expect(newMonthYear.monthNumber).toBe(8);
    expect(newMonthYear.numberOfDays).toBe(31);
  });

  it('should return the correct month year after decrementing months', () => {      
    const mockDate = new Date(2024, 5, 15);
    service['currentMonthYear'] = {
      month: mockDate.toLocaleString('default', { month: 'long' }),
      year: mockDate.getFullYear(),
      date: mockDate,
      monthNumber: mockDate.getMonth() + 1,
      numberOfDays: new Date(mockDate.getFullYear(), mockDate.getMonth() + 1, 0).getDate(),
    };    

    const newMonthYear = service.getNewCurrentMonthYear(-2); // Decrement by 2 months  

    expect(newMonthYear.month).toBe('April');
    expect(newMonthYear.year).toBe(2024);
    expect(newMonthYear.monthNumber).toBe(4);
    expect(newMonthYear.numberOfDays).toBe(30);
  });

});
