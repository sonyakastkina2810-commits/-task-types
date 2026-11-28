// src/index.d.ts

export type Gender = 'male' | 'female';

export interface User {
    name: string;
    age: number;
    gender: Gender;
}

export interface Employee extends User {
    company: string;
}

export declare function getPersons(): User[];

export declare function personToString(person: User | Employee): string;