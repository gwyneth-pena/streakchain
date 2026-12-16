import { Injectable } from '@angular/core';

export interface CurrentMonthYear {
  month: string;
  year: number;
  date: Date;
  monthNumber: number;
  numberOfDays: number;

}

@Injectable({
  providedIn: 'root',
})
export class DateService {

  private now = new Date();

  private currentMonthYear: CurrentMonthYear = {
    date: this.now,
    month: this.now.toLocaleString('default', { month: 'long' }),
    year: this.now.getFullYear(),
    monthNumber: this.now.getMonth() + 1,
    numberOfDays: new Date(this.now.getFullYear(), this.now.getMonth() + 1, 0).getDate(),
  };

  private dayNames: { [key: string]: string } = {
    0: 'Sun',
    1: 'Mon',
    2: 'Tue',
    3: 'Wed',
    4: 'Thu',
    5: 'Fri',
    6: 'Sat',
  };

  private months: { [key: string]: string } = {
    1: 'January',
    2: 'February',
    3: 'March',
    4: 'April',
    5: 'May',
    6: 'June',
    7: 'July',
    8: 'August',
    9: 'September',
    10: 'October',
    11: 'November',
    12: 'December',
  };
  
  monthsObj = Object.entries(this.months);

  formatLocalDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getNewCurrentMonthYear(monthIncrement: number) {
    const currentDate = this.currentMonthYear.date;

    const targetYear = currentDate.getFullYear();
    const targetMonth = currentDate.getMonth() + monthIncrement;

    const numberOfDays = new Date(targetYear, targetMonth + 1, 0).getDate();

    const targetDay = Math.min(currentDate.getDate(), numberOfDays);

    const newDate = new Date(targetYear, targetMonth, targetDay);

    this.currentMonthYear = {
      month: newDate.toLocaleString('default', { month: 'long' }),
      year: newDate.getFullYear(),
      date: newDate,
      monthNumber: newDate.getMonth() + 1,
      numberOfDays: numberOfDays,
    };

    return this.currentMonthYear;
  }

  getCalendarDays() {
    const { monthNumber, year } = this.currentMonthYear;
    const numberOfDays = new Date(year, monthNumber, 0).getDate();
    const today = new Date();
    const calendarDays = [];

    for (let i = 1; i <= numberOfDays; i++) {
      const date = new Date(year, monthNumber - 1, i);
      calendarDays.push({
        day: i,
        isToday:
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear(),
        dayName: this.dayNames[date.getDay()],
      });
    }

    return calendarDays;
  }
}
