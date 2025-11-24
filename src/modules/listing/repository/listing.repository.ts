import { Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { Location } from 'src/modules/user/domain/user.model';
import { PrismaService } from 'src/prisma/prisma.service';
import { Dietary, Listing } from '../domain/listing.model';

@Injectable()
export class ListingRepository {
    constructor(private readonly prisma: PrismaService) { }

    /* ---------- create ---------- */
    async create(data: CreateListingRepoInput): Promise<Listing> {
        const row = await this.prisma.listing.create({ data });
        return this.toDomain(row);
    }

    /* ---------- read ---------- */
    async findById(id: string): Promise<Listing | null> {
        const row = await this.prisma.listing.findUnique({ where: { id } });
        return row ? this.toDomain(row) : null;
    }

    /* ---------- geo + dietary ---------- */
    async findNear(params: {
        coords: [number, number]; // [lng, lat]
        maxDistance?: number;     // metres
        dietary?: Dietary;
        take?: number;
    }): Promise<Listing[]> {
        const filter: any = {
            location: {
                $nearSphere: {  // ← Changed from $near
                    $geometry: { type: 'Point', coordinates: params.coords },
                    $maxDistance: params.maxDistance ?? 5000,
                },
            },
        };

        if (params.dietary) filter.dietary = params.dietary;

        const rows = await this.prisma.listing.findRaw({
            filter,
            options: { limit: params.take ?? 20 },
        });

        return (rows as unknown as any[]).map(this.toDomain);
    }

    /* ---------- mapper ---------- */
    private toDomain(row: any): Listing {
        return {
            id: row.id ?? row._id.$oid, // ← Handle both formats Because findById uses Prisma-client (findUnique) which returns already-mapped id, but findRaw returns _id.$oid
            title: row.title,
            description: row.description,
            dietary: row.dietary as Dietary,
            images: row.images,
            availablePortions: row.availablePortions,
            cuisine: row.cuisine,
            price: row.price,
            location: row.location as Location,
            pickupUntil: row.pickupUntil,
            cookId: row.cookId,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        };
    }
}

/* ---------- input type for create (repo-internal) ---------- */
type CreateListingRepoInput = Prisma.ListingCreateInput;