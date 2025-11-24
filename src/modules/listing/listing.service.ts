import { Injectable } from '@nestjs/common';
import { Dietary, Listing } from './domain/listing.model';
import type { CreateListingDto } from './dto/create-listing.dto';
import { ListingRepository } from './repository/listing.repository';

@Injectable()
export class ListingService {
    constructor(private readonly repo: ListingRepository) { }

    /**
     * Creates a new meal listing for a home cook
     * @param {string} cookId - ID of the cook creating the listing
     * @param {CreateListingDto} dto - Meal listing details including title, description, price, etc.
     * @returns {Promise<Listing>} The newly created meal listing
     * @example
     * const listing = await listingService.createListing('cook123', {
     *   title: 'Homemade Lasagna',
     *   description: 'Fresh pasta with beef and cheese',
     *   price: 12.50,
     *   availablePortions: 8,
     *   pickupUntil: '2024-01-20T18:00:00Z',
     *   coordinates: [-73.935242, 40.730610]
     * });
    */
    async createListing(cookId: string, dto: CreateListingDto): Promise<Listing> {
        return this.repo.create({
            title: dto.title,
            description: dto.description,
            dietary: dto.dietary,
            images: dto.images,
            availablePortions: dto.availablePortions,
            cuisine: dto.cuisine,
            price: dto.price,
            pickupUntil: new Date(dto.pickupUntil),
            location: { type: 'Point', coordinates: dto.coordinates },
            cook: { connect: { id: cookId } },
        });
    }

    /**
     * Finds a meal listing by its unique identifier
     * @param {string} id - The listing ID to search for
     * @returns {Promise<Listing | null>} The found listing or null if not found
     * @example
     * const listing = await listingService.getById('listing123');
    */
    async getById(id: string): Promise<Listing | null> {
        return this.repo.findById(id);
    }

    /**
     * Finds meal listings geographically near specified coordinates
     * @param {Object} params - Search parameters
     * @param {number} params.lng - Longitude for search center point
     * @param {number} params.lat - Latitude for search center point  
     * @param {number} [params.maxDistance] - Maximum distance in meters (optional)
     * @param {Dietary} [params.dietary] - Filter by dietary restrictions (optional)
     * @param {number} [params.take] - Maximum number of results to return (optional)
     * @returns {Promise<Listing[]>} Array of nearby meal listings
     * @example
     * const listings = await listingService.findNearby({
     *   lng: -73.935242,
     *   lat: 40.730610,
     *   maxDistance: 5000, // 5km radius
     *   dietary: 'VEGETARIAN',
     *   take: 20
     * });
    */
    async findNearby(params: {
        lng: number;
        lat: number;
        maxDistance?: number;
        dietary?: Dietary;
        take?: number;
    }): Promise<Listing[]> {
        return this.repo.findNear({
            coords: [params.lng, params.lat],
            maxDistance: params.maxDistance,
            dietary: params.dietary,
            take: params.take,
        });
    }
}