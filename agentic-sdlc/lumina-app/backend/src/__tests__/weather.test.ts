import request from 'supertest';
import app from '../app';

describe('Weather API', () => {
  describe('GET /api/weather', () => {
    it('should return 400 if city is missing', async () => {
      const res = await request(app).get('/api/weather');
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should return 200 and weather data for a valid city', async () => {
      const res = await request(app).get('/api/weather?city=London&units=metric');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('city', 'London');
      expect(res.body).toHaveProperty('temp');
      expect(res.body).toHaveProperty('condition');
    });
  });

  describe('GET /api/forecast', () => {
    it('should return 400 if city is missing', async () => {
      const res = await request(app).get('/api/forecast');
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should return 200 and forecast data for a valid city', async () => {
      const res = await request(app).get('/api/forecast?city=London');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });
});
