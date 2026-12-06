import autoImage from "@assets/automobile_car_vehic_1b402b37.jpg";
import heavyImage from "@assets/heavy_machinery_equi_09b3c560.jpg";
import woodenImage from "@assets/wooden_crate_packing_50a7b666.jpg";
import palletImage from "@assets/palletization_wareho_ae154d1b.jpg";
import bundlingImage from "@assets/cargo_bundling_strap_d7a882d9.jpg";
import heroImage from "@assets/industrial_shipping__dca51243.jpg";
import teamImage from "@assets/warehouse_logistics__23b6dc46.jpg";

export interface StaticGalleryImage {
  id: string;
  /**
   * Accepts either a bundled asset import or any external cloud image URL
   * (e.g. "https://res.cloudinary.com/your-cloud/image/upload/v1/project1.jpg").
   */
  imageUrl: string;
  caption: string;
  category: string;
  order: number;
}

/**
 * Gallery items displayed on /gallery.
 * Add new entries or replace `imageUrl` with your cloud image URLs.
 */
export const GALLERY_IMAGES: StaticGalleryImage[] = [
  {
    id: "1",
    imageUrl: heroImage,
    caption: "Shipping container cargo operations",
    category: "General",
    order: 1,
  },
  {
    id: "2",
    imageUrl: autoImage,
    caption: "Automobile lashing service",
    category: "Automobile",
    order: 2,
  },
  {
    id: "3",
    imageUrl: heavyImage,
    caption: "Heavy equipment securing",
    category: "Heavy Equipment",
    order: 3,
  },
  {
    id: "4",
    imageUrl: woodenImage,
    caption: "Custom wooden packing",
    category: "Packing",
    order: 4,
  },
  {
    id: "5",
    imageUrl: palletImage,
    caption: "Palletization service",
    category: "Palletization",
    order: 5,
  },
  {
    id: "6",
    imageUrl: bundlingImage,
    caption: "Cargo bundling operations",
    category: "Bundling",
    order: 6,
  },
  {
    id: "7",
    imageUrl: teamImage,
    caption: "Our professional team",
    category: "General",
    order: 7,
  },
];

export const GALLERY_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category))),
];
