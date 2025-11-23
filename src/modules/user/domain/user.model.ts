export type Location = {
  type: 'Point';
  coordinates: [number, number];
};

export class User {
  id: string;
  email: string;
  password: string;
  name: string;
  location: Location;
  createdAt: Date;
  updatedAt: Date;
}