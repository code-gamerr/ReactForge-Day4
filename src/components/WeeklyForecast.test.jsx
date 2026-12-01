import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import WeeklyForecast from './WeeklyForecast';

describe('WeeklyForecast component', () => {
  const mockForecast = {
    list: [
      {
        dt_txt: '2024-01-01 12:00:00',
        main: { temp: 20 },
        weather: [{ icon: '02d' }],
      },
      {
        dt_txt: '2024-01-02 12:00:00',
        main: { temp: 22 },
        weather: [{ icon: '01d' }],
      },
      {
        dt_txt: '2024-01-03 12:00:00',
        main: { temp: 19 },
        weather: [{ icon: '03d' }],
      },
      {
        dt_txt: '2024-01-04 12:00:00',
        main: { temp: 17 },
        weather: [{ icon: '04d' }],
      },
      {
        dt_txt: '2024-01-05 12:00:00',
        main: { temp: 21 },
        weather: [{ icon: '02d' }],
      },
      {
        dt_txt: '2024-01-01 15:00:00',
        main: { temp: 25 },
        weather: [{ icon: '01d' }],
      },
    ],
  };

  it('returns null when forecast is not provided', () => {
    const { container } = render(<WeeklyForecast forecast={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders title', () => {
    render(<WeeklyForecast forecast={mockForecast} />);
    expect(screen.getByText('Weekly Forecast')).toBeInTheDocument();
  });

  it('filters and displays only 12:00:00 entries', () => {
    render(<WeeklyForecast forecast={mockForecast} />);
    const dates = screen.getAllByText(/\/\d{1,2}\/\d{4}/);
    expect(dates).toHaveLength(5);
  });

  it('renders temperatures', () => {
    render(<WeeklyForecast forecast={mockForecast} />);
    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('22°C')).toBeInTheDocument();
    expect(screen.getByText('21°C')).toBeInTheDocument();
  });

  it('renders weather icons', () => {
    render(<WeeklyForecast forecast={mockForecast} />);
    const images = screen.getAllByRole('presentation');
    expect(images).toHaveLength(5);
  });

  it('formats dates correctly', () => {
    render(<WeeklyForecast forecast={mockForecast} />);
    expect(screen.getByText('1/1/2024')).toBeInTheDocument();
  });

  it('rounds temperatures correctly', () => {
    const fractionalForecast = {
      list: [
        {
          dt_txt: '2024-01-01 12:00:00',
          main: { temp: 20.7 },
          weather: [{ icon: '02d' }],
        },
        {
          dt_txt: '2024-01-02 12:00:00',
          main: { temp: 20.3 },
          weather: [{ icon: '01d' }],
        },
      ],
    };
    render(<WeeklyForecast forecast={fractionalForecast} />);
    expect(screen.getByText('21°C')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();
  });
});
