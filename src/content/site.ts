/** Which home page design is live: 1 Product, 2 Brand, 3 Tiles. Preview all three at /design/1, /design/2 and /design/3. */
export type HomeVersion = 1 | 2 | 3;
export const homeVersion: HomeVersion = 1;

export const homeVersions: Record<HomeVersion, string> = { 1: "Product", 2: "Brand", 3: "Tiles" };
