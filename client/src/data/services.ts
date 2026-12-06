import autoImage from "@assets/automobile_car_vehic_1b402b37.jpg";
import heavyImage from "@assets/heavy_machinery_equi_09b3c560.jpg";
import woodenImage from "@assets/wooden_crate_packing_50a7b666.jpg";
import palletImage from "@assets/palletization_wareho_ae154d1b.jpg";
import bundlingImage from "@assets/cargo_bundling_strap_d7a882d9.jpg";
import heroImage from "@assets/industrial_shipping__dca51243.jpg";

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
   * Accepts either a bundled asset import or an external cloud image URL
   * (e.g. "https://res.cloudinary.com/your-cloud/image/upload/...").
   */
  imageUrl: string;
  workflowSteps: WorkflowStep[];
  /**
   * List of image URLs (cloud links or bundled assets) shown on the service detail page.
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
    title: "Automobile Lashing",
    shortDescription:
      "Professional securing of vehicles for safe transportation across all distances.",
    fullDescription:
      "Our specialized team uses premium-grade wheel straps, soft tie-downs, and container anchoring systems to secure passenger cars, SUVs, luxury vehicles, and commercial vans inside shipping containers, flat racks, and Ro-Ro vessels.\n\nEvery vehicle is carefully positioned, chocked, and lashed using non-abrasive tensioning gear so there is zero movement or contact damage throughout sea, land, or multimodal transit.",
    importance:
      "Vehicles are high-value assets susceptible to shifting, suspension stress, and bodywork scratches during ocean or road transport. Proper multi-point lashing eliminates movement under heavy braking, vessel rolling, and port handling, ensuring vehicles arrive in showroom condition.",
    imageUrl: autoImage,
    workflowSteps: [
      {
        title: "Vehicle Inspection",
        description: "Pre-loading condition check and container cleanliness verification.",
      },
      {
        title: "Positioning & Chocking",
        description: "Precision placement with wheel chocks and protective spacing.",
      },
      {
        title: "Multi-Point Lashing",
        description: "Securing with certified soft straps and ratchet tensioners.",
      },
      {
        title: "Final Quality Check",
        description: "Tension audit and photographic documentation before sealing.",
      },
    ],
    galleryImages: [autoImage, heroImage],
    features: [
      "Non-abrasive wheel & chassis straps",
      "Heavy-duty wooden wheel chocks",
      "Single and multi-car container loading",
      "Luxury & classic vehicle protection",
      "Compliant with international shipping standards",
    ],
    enabled: true,
    order: 1,
  },
  {
    id: "2",
    slug: "heavy-equipment-lashing",
    title: "Heavy Equipment Lashing",
    shortDescription:
      "Specialized lashing solutions for heavy machinery and industrial equipment.",
    fullDescription:
      "We provide engineered securing solutions for excavators, cranes, generators, transformers, CNC machines, and oversized industrial cargo on flat racks, open-top containers, and breakbulk vessels.\n\nOur crew calculates load distribution, center of gravity, and lashing angles using high-tensile chains, turnbuckles, wire ropes, and heavy timber blocking to keep extreme weights locked in place.",
    importance:
      "Overweight and out-of-gauge machinery poses major safety and financial risks if inadequately restrained. Certified heavy lashing protects port workers, vessels, and multimillion-dollar machinery from shifting under dynamic marine forces.",
    imageUrl: heavyImage,
    workflowSteps: [
      {
        title: "Load Assessment",
        description: "Evaluating weight, dimensions, center of gravity, and lashing points.",
      },
      {
        title: "Blocking & Bracing",
        description: "Installing heavy timber cribbing and steel stoppers on the deck/flat rack.",
      },
      {
        title: "Chain & Belt Tensioning",
        description: "Applying rated chains, shackles, and turnbuckles at optimal angles.",
      },
      {
        title: "Safety Certification",
        description: "Thorough tension inspection and sign-off prior to dispatch.",
      },
    ],
    galleryImages: [heavyImage, heroImage],
    features: [
      "High-tensile chains, wire ropes & turnbuckles",
      "Flat rack & open-top container specialists",
      "Custom timber blocking and bracing",
      "Out-of-gauge (OOG) cargo expertise",
      "Trained heavy-rigging crew",
    ],
    enabled: true,
    order: 2,
  },
  {
    id: "3",
    slug: "wooden-packing",
    title: "Wooden Packing",
    shortDescription:
      "Custom wooden crates and packaging for fragile and valuable items.",
    fullDescription:
      "Our skilled carpenters fabricate custom wooden crates, export boxes, skids, and internal partitions tailored to the exact geometry of your machinery, electronics, glass, or fragile industrial components.\n\nWe use heat-treated, ISPM-15 compliant timber along with moisture barriers, VCI anti-corrosion wraps, foam cushioning, and shock protection for global export.",
    importance:
      "Standard packaging often fails under stacking loads, forklift handling, and humid marine climates. Custom-engineered wooden crating safeguards sensitive equipment from impact, vibration, and moisture while meeting international customs quarantine rules.",
    imageUrl: woodenImage,
    workflowSteps: [
      {
        title: "Cargo Measurement",
        description: "On-site measurement and assessment of fragility and weight.",
      },
      {
        title: "Custom Crate Design",
        description: "Building ISPM-15 certified timber bases, walls, and bracing.",
      },
      {
        title: "Protective Lining",
        description: "Adding moisture barriers, desiccants, and shock-absorbing foam.",
      },
      {
        title: "Sealing & Marking",
        description: "Securing lids, stenciling handling symbols, and export labeling.",
      },
    ],
    galleryImages: [woodenImage, palletImage],
    features: [
      "ISPM-15 heat-treated export timber",
      "Custom sizes for any cargo geometry",
      "Moisture barrier & vacuum-foil options",
      "Internal foam & shock-mount bracing",
      "On-site or warehouse crating available",
    ],
    enabled: true,
    order: 3,
  },
  {
    id: "4",
    slug: "palletization",
    title: "Palletization",
    shortDescription:
      "Efficient pallet solutions for organized and stackable cargo handling.",
    fullDescription:
      "We offer complete palletization services using standard Euro, UK, and custom-built wooden pallets combined with heavy-duty stretch wrapping, corner boards, and strapping.\n\nWhether consolidating loose cartons, drums, bags, or industrial parts, our palletization optimizes warehouse space, container cube utilization, and forklift safety.",
    importance:
      "Loose cargo slows down loading, increases labor costs, and suffers higher damage rates during transit. Proper palletization unitizes goods for fast mechanical handling, stable stacking, and clean inventory control.",
    imageUrl: palletImage,
    workflowSteps: [
      {
        title: "Sorting & Grouping",
        description: "Organizing cartons or units by weight, size, and destination.",
      },
      {
        title: "Pallet Selection",
        description: "Choosing heat-treated standard or custom-sized pallets.",
      },
      {
        title: "Stacking & Wrapping",
        description: "Balanced layering with edge protectors and industrial stretch film.",
      },
      {
        title: "Strapping & Labeling",
        description: "Cross-strapping for stability and clear barcode/shipping labels.",
      },
    ],
    galleryImages: [palletImage, bundlingImage],
    features: [
      "Standard & custom ISPM-15 pallets",
      "High-tension stretch & shrink wrapping",
      "Edge protectors & top-cap sheets",
      "Drum, carton & bag unitization",
      "Maximized container space efficiency",
    ],
    enabled: true,
    order: 4,
  },
  {
    id: "5",
    slug: "bundling-service",
    title: "Bundling Service",
    shortDescription:
      "Professional bundling and strapping for secure cargo grouping.",
    fullDescription:
      "Our bundling services consolidate pipes, steel profiles, timber, extrusions, and multiple loose items into tight, manageable units using high-strength PET/steel strapping and protective dunnage.\n\nWe ensure uniform tension and protective edge padding so bundles remain intact during crane lifts, forklift transfers, and long-haul transport.",
    importance:
      "Unbundled long or loose materials can scatter, bend, or create severe handling hazards during loading and unloading. Tightly engineered bundling streamlines freight movement and minimizes surface abrasion.",
    imageUrl: bundlingImage,
    workflowSteps: [
      {
        title: "Material Alignment",
        description: "Grouping and squaring cargo items with timber spacers if needed.",
      },
      {
        title: "Edge & Surface Protection",
        description: "Placing protective pads where straps contact finished surfaces.",
      },
      {
        title: "High-Tension Strapping",
        description: "Securing with heavy-duty PET or steel bands at calculated intervals.",
      },
      {
        title: "Handling Check",
        description: "Verifying bundle rigidity for safe crane or forklift lifting.",
      },
    ],
    galleryImages: [bundlingImage, heroImage],
    features: [
      "Heavy-duty PET & steel strapping",
      "Timber dunnage & separator placement",
      "Surface & corner scratch protection",
      "Ideal for pipes, steel & profiles",
      "Fast turnaround at port or warehouse",
    ],
    enabled: true,
    order: 5,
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
