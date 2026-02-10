import { Request, Response } from 'express';

export class WeatherController {
  static async getCurrentWeather(req: Request, res: Response) {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: 'City is required' });
    }

    // Stubbed data for now
    const mockWeather = {
      city: city as string,
      temp: 20,
      feelsLike: 18,
      humidity: 60,
      windSpeed: 5,
      condition: 'Sunny',
      iconCode: '01d',
      timestamp: new Date().toISOString(),
    };

    res.json(mockWeather);
  }

  static async getForecast(req: Request, res: Response) {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: 'City is required' });
    }

    // Stubbed data for now
    const mockForecast = Array(5).fill(null).map((_, i) => ({
      date: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
      highTemp: 22,
      lowTemp: 15,
      condition: 'Cloudy',
      iconCode: '03d',
    }));

    res.json(mockForecast);
  }
}
