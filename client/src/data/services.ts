export interface WorkflowStep {
  title: string;
  description?: string;
}

export interface StaticService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  importance: string;
  /**
   * Paste your Cloudinary image URL here
   * (e.g. "https://res.cloudinary.com/<cloud_name>/image/upload/v1/services/service.jpg").
   */
  imageUrl: string;
  workflowSteps: WorkflowStep[];
  /**
   * List of Cloudinary image URLs shown on the service detail page.
   */
  galleryImages: string[];
  features: string[];
  enabled: boolean;
  order: number;
}

export const SERVICES: StaticService[] = [
  {
    id: "1",
    slug: "automobile-lashing",
    title: "Automobile & Heavy Machinery Lashing",
    shortDescription:
      "Secure and professional lashing solutions for vehicles and heavy machinery to ensure safe global transportation.",
    fullDescription:
      "Scotlink Logistics provides expert lashing services for automobiles, industrial equipment, and heavy-duty machinery to ensure safe and reliable transport across sea, land, and air routes. Using certified lashing materials, heavy-grade belts, chains, and customized securing techniques, our team ensures cargo remains completely stable throughout transit.Whether you’re shipping luxury cars, construction equipment, forklifts, generators, or oversized machinery, Scotlink Logistics delivers top-tier lashing solutions tailored to your cargo’s size, weight, and structure. Our trained specialists follow strict safety standards and international shipping guidelines to prevent even the slightest movement during handling or transportation.",
    importance:
      "Proper lashing is essential to prevent cargo movement, tipping, friction damage, and high-value loss during transit. Poorly secured vehicles or machinery can cause massive financial losses and safety hazards. Scotlink Logistics professional lashing ensures full protection of your cargo, minimizing risks, avoiding transit damage, and guaranteeing complete peace of mind.",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765531342/WhatsApp_Image_2025-12-11_at_6.10.56_PM_hzyr3o.jpg",
    workflowSteps: [
      {
        title: "Inspection & Assessment",
        description: "We examine the vehicle or machinery dimensions, weight, and anchor points to determine the correct lashing method.",
      },
      {
        title: "Material Preparation",
        description: "High-tension belts, chains, chocks, and securing equipment are prepared according to cargo requirements.",
      },
      {
        title: "Professional Lashing",
        description: "Our team securely lashes the cargo using certified materials to prevent any movement.",
      },
      {
        title: "Final Safety Check",
        description: "A complete inspection is done to ensure tightness, balance, and compliance with international safety standards.",
      },
    ],
    galleryImages: [
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521024/WhatsApp_Image_2025-12-11_at_5.52.54_PM_v076m6.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521024/WhatsApp_Image_2025-12-11_at_5.04.42_PM_nyd0wu.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521029/WhatsApp_Image_2025-12-11_at_6.13.17_PM_gxsfei.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765521023/WhatsApp_Image_2025-12-11_at_5.04.40_PM_y4nrog.jpg"
    ],
    features: [
      "Certified lashing materials and equipment",
      "Trained and experienced lashing professionals",
      "Suitable for cars, SUVs, trucks, machinery, and equipment",
      "Compliance with international shipping standards",
      "Damage prevention and maximum cargo stability",
    ],
    enabled: true,
    order: 1,
  },
  {
    id: "2",
    slug: "wooden-box-packing",
    title: "Wooden Box Packing",
    shortDescription:
      "Strong, customized wooden box packing for fragile, heavy, and export-grade cargo protection.",
    fullDescription:
      "Scotlink Logistics offers high-quality wooden box packing solutions designed to protect your cargo from external impact, vibration, moisture, and rough handling during shipping. Our wooden boxes are crafted using durable, heat-treated, ISPM-15-compliant timber suitable for international export. From delicate machinery parts to household goods, electronics, industrial equipment, and irregular-shaped cargo, Scotlink Logistics provides fully customized packing options based on size, weight, and fragility. Our packing ensures maximum strength, long-distance durability, and complete safety",
    importance:
      "Wooden box packing is essential for safeguarding sensitive cargo against breakage, compression, and environmental conditions. With strong structural support, it ensures safe export movement, making your cargo fully ready for international shipping standards.",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765528073/COVER-1_x3i3iz.jpg",
    workflowSteps: [
      {
        title: "Cargo Assessment",
        description: "We analyze the dimensions, weight, and fragility of the cargo to design the right wooden box.",
      },
      {
        title: "Box Fabrication",
        description: "Custom wooden boxes are built using heat-treated and export-approved wood.",
      },
      {
        title: "Cargo Placement",
        description: "The cargo is carefully placed with protective padding and stabilizers.",
      },
      {
        title: "Sealing & Securement",
        description: "The box is closed, nailed, strapped, and prepared for shipment.",
      },
    ],
    galleryImages: [
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526332/WhatsApp_Image_2025-12-11_at_5.07.12_PM_nqkprq.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765526332/WhatsApp_Image_2025-12-11_at_5.07.12_PM_nqkprq.jpg",
    ],
    features: [
      "ISPM-15 certified wooden boxes",
      "Custom sizes for any cargo type",
      "Strong, durable, and export-ready",
      "Ideal for fragile and sensitive items",
      "Enhanced shock and vibration protection.",
    ],
    enabled: true,
    order: 2,
  },
  {
    id: "3",
    slug: "partition-in-container",
    title: "Partition in Container",
    shortDescription:
      "Customized container partitions for safe cargo segregation and optimized container usage.",
    fullDescription:
      "Scotlink Logistics provides professional partitioning solutions inside shipping containers to separate different types of cargo, prevent shifting, and maximize container space utilization. Our team custom-builds wooden, metal, or hybrid partitions depending on the cargo weight and protection levels required. Partitioning is ideal when loading mixed cargo, fragile items, vehicles, machinery, or cargo requiring isolation. Scotlink Logistics ensures every partition is securely fitted, stable, and compliant with international shipping safety standards.",
    importance:
      "Partitions prevent cargo from colliding, shifting, or getting damaged during transit. They also help in optimized loading, improved safety, and better space management — essential for businesses transporting mixed goods.",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523150/WhatsApp_Image_2025-12-11_at_5.11.48_PM_1_j7gdnk.jpg",
    workflowSteps: [
      {
        title: "Cargo Planning",
        description: "We design a customized container layout based on cargo type and quantity.",
      },
      {
        title: "Partition Construction",
        description: "Strong wooden or metal dividers are built and installed inside the container.",
      },
      {
        title: "Cargo Loading",
        description: "Goods are loaded carefully into each partitioned section.",
      },
      {
        title: "Final Strength Check",
        description: "We ensure full stability and secure fitting before sealing the container.",
      },
    ],
    galleryImages: [
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523151/WhatsApp_Image_2025-12-11_at_5.11.48_PM_krcy7n.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765523149/WhatsApp_Image_2025-12-11_at_5.11.48_PM_2_jgziff.jpg",
    ],
    features: [
      "Suitable for mixed cargo and fragile goods",
      "Custom-built wooden or metal partitions",
      "Prevents cargo movement and collision",
      "Improves container space utilization",
      "Complies with global shipping standards",
    ],
    enabled: true,
    order: 3,
  },
  {
    id: "4",
    slug: "palletization",
    title: "Palletization",
    shortDescription:
      "Standardized pallet packing for safe, stable, and efficient cargo handling and transportation.",
    fullDescription:
      "Scotlink Logistics offers professional palletization services using high-quality wooden and plastic pallets suitable for export cargo. Palletizing helps organize goods, improve stability, simplify loading/unloading, and offer additional protection during transit. Our palletization process includes shrink-wrapping, strapping, cushioning, and weight distribution to ensure your cargo stays stable and damage-free. Whether it’s cartons, machinery parts, FMCG goods, or mixed cargo, Scotlink Logistics ensures proper packing that meets international shipping standards.",
    importance:
      "Palletization prevents cargo from falling, tilting, or deforming during transit. It enhances logistic efficiency, reduces handling time, improves safety, and ensures compliance with warehouse and export requirements.",
    imageUrl: "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520679/WhatsApp_Image_2025-12-11_at_5.07.13_PM_tdyton.jpg",
    workflowSteps: [
      {
        title: "Cargo Sorting",
        description: "Cargo is segregated and grouped based on type and weight.",
      },
      {
        title: "Pallet Preparation",
        description: "Strong wooden/plastic pallets are selected according to cargo needs.",
      },
      {
        title: "Stacking & Wrapping",
        description: "Goods are arranged, strapped, and shrink-wrapped for stability.",
      },
      {
        title: "Final QC",
        description: "Our team checks weight balance, wrapping tightness, and transit readiness.",
      },
    ],
    galleryImages: [
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520679/WhatsApp_Image_2025-12-11_at_5.07.13_PM_tdyton.jpg",
      "https://res.cloudinary.com/do3zh3ch8/image/upload/v1765520678/WhatsApp_Image_2025-12-11_at_5.08.35_PM_l0vnoc.jpg",
    ],
    features: [
      "Export-grade pallet packing",
      "Shrink-wrapping and strapping included",
      "Compatible with all warehouse systems",
      "Suitable for cartons, equipment, and mixed cargo",
      "Improves stability and loading efficiency",
    ],
    enabled: true,
    order: 4,
  },
];

export function getEnabledServices(): StaticService[] {
  return [...SERVICES]
    .filter((service) => service.enabled)
    .sort((a, b) => a.order - b.order);
}

export function getServiceBySlug(slug: string): StaticService | undefined {
  return SERVICES.find((service) => service.slug === slug && service.enabled);
}
