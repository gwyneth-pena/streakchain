import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Statistics } from './statistics';
import { Habit, HabitService } from '../../shared/services/habit-service';
import { of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HabitStatistics, StatisticsService } from '../../shared/services/statistics-service';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Statistics', () => {
  let component: Statistics;
  let fixture: ComponentFixture<Statistics>;
  let habitsService: HabitService;
  let statisticsService: StatisticsService;

  const mockHabits: Habit[] = [
    {
      id: 1,
      name: 'Reading',
      color: '#ff0000',
      frequency: 3,
      last_used: new Date(),
    } as Habit,
    {
      id: 2,
      name: 'Writing',
      color: '#00ff00',
      frequency: 2,
      last_used: new Date(),
    } as Habit,
  ];

  const mockStatistics: HabitStatistics = {
    habit_with_max_streak: {
      habit_with_max_streak: 'Reading',
      max_streak: 3,
    },
    total_logs: 10,
    completion_rates: {
      percentages_per_habit: {
        Reading: 30,
        Writing: 70,
      },
      total_percentage: 90,
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statistics, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Statistics);
    habitsService = TestBed.inject(HabitService);
    statisticsService = TestBed.inject(StatisticsService);
    component = fixture.componentInstance;

    vi.spyOn(habitsService, 'get').mockReturnValue(
      of(new HttpResponse<Habit[]>({ status: 200, body: [] }))
    );
    vi.spyOn(statisticsService, 'get').mockReturnValue(
      of(new HttpResponse<HabitStatistics>({ status: 200, body: null }))
    );

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show habits', async () => {
    vi.spyOn(habitsService, 'get').mockReturnValue(
      of(new HttpResponse<Habit[]>({ status: 200, body: mockHabits }))
    );

    await component.ngOnInit();

    expect(component.habits()).toEqual(mockHabits);
  });

  it('should show statistics', async () => {
    vi.spyOn(habitsService, 'get').mockReturnValue(
      of(new HttpResponse<Habit[]>({ status: 200, body: mockHabits }))
    );
    vi.spyOn(statisticsService, 'get').mockReturnValue(
      of(new HttpResponse<HabitStatistics>({ status: 200, body: mockStatistics }))
    );

    await component.ngOnInit();

    expect(component.statistics()).toEqual(mockStatistics);
  });
});