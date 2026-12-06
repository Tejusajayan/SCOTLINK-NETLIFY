export interface StaticGalleryImage {
  id: string;
  /**
   * Paste your Cloudinary image URL here
   * (e.g. "https://res.cloudinary.com/<cloud_name>/image/upload/v1/gallery/project1.jpg").
   */
  imageUrl: string;
  caption: string;
  category: string;
  order: number;
}

/**
 * Gallery items displayed on /gallery.
 * Replace each "PASTE_CLOUDINARY_URL_HERE" placeholder with your Cloudinary URL.
 */
export const GALLERY_IMAGES: StaticGalleryImage[] = [
  {
    id: "1",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765531342/WhatsApp_Image_2025-12-11_at_6.10.56_PM_hzyr3o.jpg",
    caption: "Shipping container cargo operations",
    category: "Automobile",
    order: 1,
  },
  {
    id: "2",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521029/WhatsApp_Image_2025-12-11_at_6.13.17_PM_gxsfei.jpg",
    caption: "Automobile lashing service",
    category: "Automobile",
    order: 2,
  },
  {
    id: "3",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521025/WhatsApp_Image_2025-12-11_at_6.07.03_PM_tpe9qs.jpg",
    caption: "Heavy equipment securing",
    category: "Automobile",
    order: 3,
  },
  {
    id: "4",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521024/WhatsApp_Image_2025-12-11_at_5.52.54_PM_v076m6.jpg",
    caption: "Custom wooden packing",
    category: "Automobile",
    order: 4,
  },
  {
    id: "5",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521024/WhatsApp_Image_2025-12-11_at_5.04.42_PM_nyd0wu.jpg",
    caption: "Palletization service",
    category: "Automobile",
    order: 5,
  },
  {
    id: "6",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521024/WhatsApp_Image_2025-12-11_at_5.52.52_PM_k2s1x3.jpg",
    caption: "Cargo bundling operations",
    category: "Automobile",
    order: 6,
  },
  {
    id: "7",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521023/WhatsApp_Image_2025-12-11_at_5.04.41_PM_fawcop.jpg",
    caption: "Our professional team",
    category: "Automobile",
    order: 7,
  },
  {
    id: "8",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521023/WhatsApp_Image_2025-12-11_at_5.04.40_PM_y4nrog.jpg",
    caption: "Our professional team",
    category: "Automobile",
    order: 8,
  },
  {
    id: "9",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765522755/WhatsApp_Image_2025-12-11_at_6.34.21_PM_t5guaj.jpg",
    caption: "Our professional team",
    category: "Heavy Equipment",
    order: 9,
  },
  {
    id: "10",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765522754/WhatsApp_Image_2025-12-11_at_6.34.20_PM_yd0eco.jpg",
    caption: "Our professional team",
    category: "Heavy Equipment",
    order: 10,
  },
  {
    id: "11",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765528073/COVER-1_x3i3iz.jpg",
    caption: "Our professional team",
    category: "Packing",
    order: 11,
  },
  {
    id: "12",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526332/WhatsApp_Image_2025-12-11_at_5.07.12_PM_nqkprq.jpg",
    caption: "Our professional team",
    category: "Packing",
    order: 12,
  },
  {
    id: "13",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526330/WhatsApp_Image_2025-12-11_at_5.07.11_PM_tr8ce1.jpg",
    caption: "Our professional team",
    category: "Packing",
    order: 13,
  },
  {
    id: "14",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765529927/WhatsApp_Image_2025-12-11_at_5.07.12_PM_1_bcm6q7.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 14,
  },
  {
    id: "15",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526332/WhatsApp_Image_2025-12-11_at_5.07.12_PM_nqkprq.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 15,
  },
  {
    id: "16",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526330/WhatsApp_Image_2025-12-11_at_5.07.11_PM_tr8ce1.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 16,
  },
  {
    id: "17",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520679/WhatsApp_Image_2025-12-11_at_5.07.13_PM_tdyton.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 17,
  },
  {
    id: "18",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520678/WhatsApp_Image_2025-12-11_at_5.07.13_PM_1_efilfl.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 18,
  },
  {
    id: "19",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520678/WhatsApp_Image_2025-12-11_at_5.08.35_PM_l0vnoc.jpg",
    caption: "Our professional team",
    category: "Palletization",
    order: 19,
  },
  {
    id: "20",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523151/WhatsApp_Image_2025-12-11_at_5.11.48_PM_krcy7n.jpg",
    caption: "Our professional team",
    category: "Partition",
    order: 20,
  },
  {
    id: "21",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523150/WhatsApp_Image_2025-12-11_at_5.11.48_PM_1_j7gdnk.jpg",
    caption: "Our professional team",
    category: "Partition",
    order: 21,
  },
  {
    id: "22",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523149/WhatsApp_Image_2025-12-11_at_5.11.48_PM_2_jgziff.jpg",
    caption: "Our professional team",
    category: "Partition",
    order: 22,
  },
];

export const GALLERY_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category))),
];
