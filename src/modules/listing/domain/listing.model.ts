import { Location } from 'src/modules/user/domain/user.model';

export enum Dietary {
    VEGAN = 'VEGAN',
    VEGETARIAN = 'VEGETARIAN',
    OMNIVORE = 'OMNIVORE',
}

export class Listing {
    id!: string;
    title!: string;
    description!: string;
    dietary!: Dietary;
    images!: string[];
    availablePortions!: number;
    cuisine!: string;
    price!: number;
    location!: Location;
    pickupUntil!: Date;
    cookId!: string;
    createdAt!: Date;
    updatedAt!: Date;
}