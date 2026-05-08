import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../server.js';

describe('Express Server', () => {

  it('should load homepage', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.text).toContain('Programarea Succesului');
  });

  it('should load CSS file', async () => {
    const res = await request(app).get('/css/navbar.css');

    expect(res.status).toBe(200);
  });

  it('should load JS file', async () => {
    const res = await request(app).get('/js/script.js');

    expect(res.status).toBe(200);
    expect(res.text).toContain('DOMContentLoaded');
  });

  it('should return 404', async () => {
    const res = await request(app).get('/random-page');

    expect(res.status).toBe(404);
  });

});