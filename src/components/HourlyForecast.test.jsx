import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HourlyForecast from './HourlyForecast';

describe('HourlyForecast component', () => {
  const mockForecast = {
    list: [
      {
        dt_txt: '2024-01-01 12:00',
        main: { temp: 20 },
        weather: [{ icon: '02d' }],
      },
      {
        dt_txt: '2024-01-01 15:00',
        main: { temp: 22 },
        weather: [{ icon: '01d' }],
      },
      {
        dt_txt: '2024-01-01 18:00',
        main: { temp: 19 },
        weather: [{ icon: '03d' }],
      },
      {
        dt_txt: '2024-01-01 21:00',
        main: { temp: 17 },
        weather: [{ icon: '04d' }],
      },
      {
        dt_txt: '2024-01-02 00:00',
        main: { temp: 15 },
        weather: [{ icon: '02d' }],
      },
      {
        dt_txt: '2024-01-02 03:00',
        main: { temp: 14 },
        weather: [{ icon: '01d' }],
      },
    ],
  };

  it('returns null when forecast is not provided', () => {
    const { container } = render(<HourlyForecast forecast={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders title', () => {
    render(<HourlyForecast forecast={mockForecast} />);
    expect(screen.getByText("Today's Forecast")).toBeInTheDocument();
  });

  it('renders only first 6 hours', () => {
    render(<HourlyForecast forecast={mockForecast} />);
    expect(screen.getByText('12:00')).toBeInTheDocument();
    expect(screen.getByText('15:00')).toBeInTheDocument();
    expect(screen.getByText('03:00')).toBeInTheDocument();
  });

  it('renders temperatures', () => {
    render(<HourlyForecast forecast={mockForecast} />);
    expect(screen.getByText('20°C')).toBeInTheDocument();
    expect(screen.getByText('22°C')).toBeInTheDocument();
    expect(screen.getByText('14°C')).toBeInTheDocument();
  });

  it('renders weather icons', () => {
    render(<HourlyForecast forecast={mockForecast} />);
    const images = screen.getAllByRole('presentation');
    expect(images).toHaveLength(6);
  });

  it('rounds temperatures correctly', () => {
    const fractionalForecast = {
      list: [
        {
          dt_txt: '2024-01-01 12:00',
          main: { temp: 20.7 },
          weather: [{ icon: '02d' }],
        },
        {
          dt_txt: '2024-01-01 15:00',
          main: { temp: 20.4 },
          weather: [{ icon: '01d' }],
        },
      ],
    };
    render(<HourlyForecast forecast={fractionalForecast} />);
    expect(screen.getByText('21°C')).toBeInTheDocument();
    expect(screen.getByText('20°C')).toBeInTheDocument();
  });
});
