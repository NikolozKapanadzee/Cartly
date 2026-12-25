import { AppController } from './app.controller';

describe('AppController', () => {
  it('reports API liveness', () => {
    expect(new AppController().health()).toEqual({ status: 'ok' });
  });
});
