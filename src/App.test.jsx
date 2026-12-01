import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { getWeatherDescription, getWeatherIcon } from './utils/weatherHelpers';

describe('Weather utility functions', () => {
  describe('getWeatherDescription', () => {
    it('returns correct description for clear sky', () => {
      expect(getWeatherDescription(0)).toBe('Clear sky');
    });

    it('returns correct description for partly cloudy', () => {
      expect(getWeatherDescription(2)).toBe('Partly cloudy');
    });

    it('returns correct description for moderate rain', () => {
      expect(getWeatherDescription(63)).toBe('Moderate rain');
    });

    it('returns correct description for thunderstorm', () => {
      expect(getWeatherDescription(95)).toBe('Thunderstorm');
    });

    it('returns unknown for invalid code', () => {
      expect(getWeatherDescription(999)).toBe('Unknown');
    });
  });

  describe('getWeatherIcon', () => {
    it('returns correct icon for clear sky', () => {
      expect(getWeatherIcon(0)).toBe('01d');
    });

    it('returns correct icon for rain', () => {
      expect(getWeatherIcon(61)).toBe('10d');
    });

    it('returns correct icon for snow', () => {
      expect(getWeatherIcon(71)).toBe('13d');
    });

    it('returns default icon for unknown code', () => {
      expect(getWeatherIcon(999)).toBe('01d');
    });
  });
});

describe('App component', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders search bar initially', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Enter CityName/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('does not render weather components initially', () => {
    render(<App />);
    expect(screen.queryByText(/Air Condition/i)).not.toBeInTheDocument();
  });

  it('fetches and displays weather data on search', async () => {
    const mockGeocodingResponse = {
      results: [
        {
          latitude: 40.7128,
          longitude: -74.006,
          name: 'New York',
          country: 'US',
        },
      ],
    };

    const mockWeatherResponse = {
      current: {
        temperature_2m: 20,
        relative_humidity_2m: 65,
        apparent_temperature: 18,
        weather_code: 2,
        cloud_cover: 50,
        wind_speed_10m: 5.5,
      },
      hourly: {
        time: Array.from({ length: 48 }, (_, i) => 
          `2024-01-0${Math.floor(i / 24) + 1}T${String(i % 24).padStart(2, '0')}:00`
        ),
        temperature_2m: Array(48).fill(20),
        weather_code: Array(48).fill(2),
      },
      daily: {
        time: ['2024-01-01', '2024-01-02', '2024-01-03'],
        weather_code: [2, 2, 2],
        temperature_2m_max: [22, 23, 21],
        temperature_2m_min: [18, 19, 17],
      },
    };

    global.fetch
      .mockResolvedValueOnce({
        json: async () => mockGeocodingResponse,
      })
      .mockResolvedValueOnce({
        json: async () => mockWeatherResponse,
      });

    render(<App />);
    
    const input = screen.getByPlaceholderText(/Enter CityName/i);
    const searchButton = screen.getByRole('button', { name: /search/i });

    await userEvent.type(input, 'New York');
    await userEvent.click(searchButton);

    await waitFor(() => {
      expect(screen.getByText(/New York, US/i)).toBeInTheDocument();
    });

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('20°C');
    expect(screen.getByText(/Partly cloudy/i)).toBeInTheDocument();
    expect(screen.getByText(/Air Condition/i)).toBeInTheDocument();
  });

  it('handles search on Enter key press', async () => {
    const mockGeocodingResponse = {
      results: [
        {
          latitude: 51.5074,
          longitude: -0.1278,
          name: 'London',
          country: 'GB',
        },
      ],
    };

    const mockWeatherResponse = {
      current: {
        temperature_2m: 15,
        relative_humidity_2m: 70,
        apparent_temperature: 13,
        weather_code: 3,
        cloud_cover: 80,
        wind_speed_10m: 7.2,
      },
      hourly: {
        time: Array.from({ length: 48 }, (_, i) => 
          `2024-01-0${Math.floor(i / 24) + 1}T${String(i % 24).padStart(2, '0')}:00`
        ),
        temperature_2m: Array(48).fill(15),
        weather_code: Array(48).fill(3),
      },
    };

    global.fetch
      .mockResolvedValueOnce({
        json: async () => mockGeocodingResponse,
      })
      .mockResolvedValueOnce({
        json: async () => mockWeatherResponse,
      });

    render(<App />);
    
    const input = screen.getByPlaceholderText(/Enter CityName/i);

    await userEvent.type(input, 'London{Enter}');

    await waitFor(() => {
      expect(screen.getByText(/London, GB/i)).toBeInTheDocument();
    });
  });

  it('handles API errors gracefully', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);
    
    const input = screen.getByPlaceholderText(/Enter CityName/i);
    const searchButton = screen.getByRole('button', { name: /search/i });

    await userEvent.type(input, 'InvalidCity');
    await userEvent.click(searchButton);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Error fetching weather'),
        expect.any(Error)
      );
    });

    consoleSpy.mockRestore();
  });

  it('handles city not found', async () => {
    const mockGeocodingResponse = {
      results: [],
    };

    global.fetch.mockResolvedValueOnce({
      json: async () => mockGeocodingResponse,
    });

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);
    
    const input = screen.getByPlaceholderText(/Enter CityName/i);
    const searchButton = screen.getByRole('button', { name: /search/i });

    await userEvent.type(input, 'NonexistentCity123');
    await userEvent.click(searchButton);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('City not found');
    });

    consoleSpy.mockRestore();
  });
});
