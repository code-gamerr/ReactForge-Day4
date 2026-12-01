import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import CurrentWeather from './CurrentWeather';

describe('CurrentWeather component', () => {
  const mockWeather = {
    name: 'New York, US',
    main: {
      temp: 20.5,
    },
    weather: [
      {
        description: 'partly cloudy',
        icon: '02d',
      },
    ],
  };

  it('renders city name', () => {
    render(<CurrentWeather weather={mockWeather} />);
    expect(screen.getByText('New York, US')).toBeInTheDocument();
  });

  it('renders temperature', () => {
    render(<CurrentWeather weather={mockWeather} />);
    expect(screen.getByText('20.5°C')).toBeInTheDocument();
  });

  it('renders weather description', () => {
    render(<CurrentWeather weather={mockWeather} />);
    expect(screen.getByText('partly cloudy')).toBeInTheDocument();
  });

  it('renders weather icon', () => {
    render(<CurrentWeather weather={mockWeather} />);
    const img = screen.getByRole('img', { name: /weather/i });
    expect(img).toHaveAttribute('src', expect.stringContaining('02d'));
  });

  it('renders with negative temperature', () => {
    const coldWeather = {
      ...mockWeather,
      main: { temp: -5 },
    };
    render(<CurrentWeather weather={coldWeather} />);
    expect(screen.getByText('-5°C')).toBeInTheDocument();
  });
});
