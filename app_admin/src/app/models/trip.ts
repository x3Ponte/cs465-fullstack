// just describes what one trip looks like when it comes back from the api.
export interface Trip {
  _id: string;
  code: string;
  name: string;
  length: string;
  start: Date;
  resort: string;
  perPerson: string;
  image: string;
  description: string;
}
