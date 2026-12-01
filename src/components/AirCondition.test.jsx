import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AirCondition from './AirCondition';

describe('AirCondition component', () => {
  const mockWeather = {
    main: {
      humidity: 65,
      feels_like: 18.5,
    },
    wind: {
      speed: 5.5,
    },
    clouds: {
      all: 50,
    },
  };

  it('renders air condition title', () => {
    render(<AirCondition weather={mockWeather} />);
    expect(screen.getByText('Air Condition')).toBeInTheDocument();
  });

  it('renders humidity', () => {
    render(<AirCondition weather={mockWeather} />);
    expect(screen.getByText(/Humidity: 65%/i)).toBeInTheDocument();
  });

  it('renders wind speed', () => {
    render(<AirCondition weather={mockWeather} />);
    expect(screen.getByText(/Wind: 5.5m\/s/i)).toBeInTheDocument();
  });

  it('renders cloud coverage', () => {
    render(<AirCondition weather={mockWeather} />);
    expect(screen.getByText(/Cloud:50%/i)).toBeInTheDocument();
  });

  it('renders feels like temperature', () => {
    render(<AirCondition weather={mockWeather} />);
    expect(screen.getByText(/Feels Like: 18.5°C/i)).toBeInTheDocument();
  });

  it('renders with zero values', () => {
    const zeroWeather = {
      main: { humidity: 0, feels_like: 0 },
      wind: { speed: 0 },
      clouds: { all: 0 },
    };
    render(<AirCondition weather={zeroWeather} />);
    expect(screen.getByText(/Humidity: 0%/i)).toBeInTheDocument();
    expect(screen.getByText(/Wind: 0m\/s/i)).toBeInTheDocument();
  });
});
