import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from './SearchBar';

describe('SearchBar component', () => {
  it('renders input and button', () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    expect(screen.getByPlaceholderText('Enter CityName')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('updates input value on typing', async () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    const input = screen.getByPlaceholderText('Enter CityName');
    await userEvent.type(input, 'London');
    
    expect(input).toHaveValue('London');
  });

  it('calls fetchWeather when button is clicked', async () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    const input = screen.getByPlaceholderText('Enter CityName');
    const button = screen.getByRole('button', { name: /search/i });
    
    await userEvent.type(input, 'Paris');
    await userEvent.click(button);
    
    expect(mockFetchWeather).toHaveBeenCalledWith('Paris');
    expect(mockFetchWeather).toHaveBeenCalledTimes(1);
  });

  it('calls fetchWeather when Enter key is pressed', async () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    const input = screen.getByPlaceholderText('Enter CityName');
    
    await userEvent.type(input, 'Tokyo{Enter}');
    
    expect(mockFetchWeather).toHaveBeenCalledWith('Tokyo');
    expect(mockFetchWeather).toHaveBeenCalledTimes(1);
  });

  it('does not call fetchWeather on other key presses', async () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    const input = screen.getByPlaceholderText('Enter CityName');
    
    await userEvent.type(input, 'Berlin');
    
    expect(mockFetchWeather).not.toHaveBeenCalled();
  });

  it('handles empty input', async () => {
    const mockFetchWeather = vi.fn();
    render(<SearchBar fetchWeather={mockFetchWeather} />);
    
    const button = screen.getByRole('button', { name: /search/i });
    await userEvent.click(button);
    
    expect(mockFetchWeather).toHaveBeenCalledWith('');
  });
});
