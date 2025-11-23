export interface IDays {
  id: number;
  date: string;
  isMarked: boolean;
}

export interface IState {
  days: IDays[];
}
