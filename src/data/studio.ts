export type GalleryCategory =
  | 'All'
  | 'Black & Grey Realism'
  | 'Fine Detail'
  | 'Portraits'
  | 'Sleeves'
  | 'Custom Artwork';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  priceLabel: string;
  priceNumeric: number;
  summary: string;
  idealFor: string;
  featured?: boolean;
  promoLabel?: string;
  defaultStyle: string;
  defaultSize: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  placement: string;
  sessionNotes: string;
  startingTier: string;
  imageSrc: string;
  imageAlt: string;
  aspectClass: string;
  gridSpanClass: string;
  defaultStyle: string;
  defaultSize: string;
}

export interface StudioLocation {
  id: string;
  label: string;
  officeName: string;
  cityTag: string;
  verbatimAddress: string;
  hoursNote: string;
  googleMapsUrl: string;
}

export interface CompletedWorkItem {
  id: string;
  title: string;
  styleLabel: string;
  placement: string;
  notes: string;
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
  defaultStyle: string;
  defaultPlacement: string;
  defaultSize: string;
}

export interface WhatsAppContact {
  id: string;
  displayNumber: string;
  rawNumber: string;
  internationalNumber: string;
  label: string;
}

export const STUDIO_BRAND = {
  shortName: 'LASTNUMBER',
  fullName: 'LASTNUMBER TATTOO STUDIO',
  headline: 'YOUR STORY. YOUR SKIN. OUR ART.',
  subheadline: 'Professional tattoo artistry. Custom designs. Exceptional detail.',
  heroImage: '/assets/aistudio/hero-lastnumber-emblem.jpg',
  heroImageAlt: 'LASTNUMBER TATTOOS black and gold storefront emblem featuring crossed tattoo machines and ornate filigree',
} as const;

export const WHATSAPP_CONTACTS: readonly WhatsAppContact[] = [
  {
    id: 'primary',
    displayNumber: '075 132 8404',
    rawNumber: '0751328404',
    internationalNumber: '27751328404',
    label: 'Studio Booking Desk 1',
  },
  {
    id: 'secondary',
    displayNumber: '082 779 2206',
    rawNumber: '0827792206',
    internationalNumber: '27827792206',
    label: 'Studio Booking Desk 2',
  },
] as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'small',
    number: '01',
    name: 'Small Tattoos',
    priceLabel: 'R250',
    priceNumeric: 250,
    summary: 'Crisp minimalist symbols, script, or compact fine-line emblems executed with clean needle precision.',
    idealFor: 'Wrist · Ankle · Neck · Behind Ear',
    defaultStyle: 'Fine-Detail Tattoos',
    defaultSize: 'Small Tattoos (From R250)',
  },
  {
    id: 'medium',
    number: '02',
    name: 'Medium Tattoos',
    priceLabel: 'R400',
    priceNumeric: 400,
    summary: 'Balanced mid-scale compositions with controlled shading, custom linework, and strong contrast.',
    idealFor: 'Forearm · Calf · Shoulder Blade',
    defaultStyle: 'Custom Artwork',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'half-sleeve',
    number: '03',
    name: 'Half Sleeve',
    priceLabel: 'R600',
    priceNumeric: 600,
    summary: 'Cohesive upper-arm or forearm sleeve foundations designed to wrap cleanly with natural muscle flow.',
    idealFor: 'Upper Arm · Forearm Wrap',
    featured: true,
    promoLabel: 'BOOKINGS FROM R600',
    defaultStyle: 'Sleeve Tattoos',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'detailed-half-sleeve',
    number: '04',
    name: 'Detailed Half Sleeve',
    priceLabel: 'R1,500',
    priceNumeric: 1500,
    summary: 'Dense black-and-grey chiaroscuro, multi-element realism, and fine micro-textures across the arm.',
    idealFor: 'Full Forearm · Upper Arm Composition',
    defaultStyle: 'Black & Grey Realism',
    defaultSize: 'Detailed Half Sleeve (From R1,500)',
  },
  {
    id: 'portraits',
    number: '05',
    name: 'Portraits',
    priceLabel: 'R2,000',
    priceNumeric: 2000,
    summary: 'High-fidelity portrait artistry capturing likeness, expressive light, and enduring tonal depth.',
    idealFor: 'Shoulder · Bicep · Chest · Thigh',
    defaultStyle: 'Portrait Tattoos',
    defaultSize: 'Portraits (From R2,000)',
  },
  {
    id: 'full-back',
    number: '06',
    name: 'Full Back',
    priceLabel: 'R5,000',
    priceNumeric: 5000,
    summary: 'Monumental full-canvas back pieces engineered for balance, architectural scale, and lifelong visual authority.',
    idealFor: 'Full Back Canvas',
    defaultStyle: 'Black & Grey Realism',
    defaultSize: 'Full Back (From R5,000)',
  },
] as const;

export const PRICING_DISCLAIMER =
  'Final quotations depend on size, detail and placement. All listed rates reflect starting studio pricing prior to artist consultation.';

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'Black & Grey Realism',
  'Fine Detail',
  'Portraits',
  'Sleeves',
  'Custom Artwork',
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'realism-lion-arch',
    title: 'Classical Arch & Lion Realism',
    category: 'Black & Grey Realism',
    placement: 'Upper Arm & Deltoid',
    sessionNotes: 'Multi-layered grey wash with crisp white highlights and classical stonework framing.',
    startingTier: 'From R1,500',
    imageSrc: '/src/assets/images/gallery_realism_1797341172656.jpg',
    imageAlt: 'Black and grey realism lion and classical arch tattoo on upper arm',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-7',
    defaultStyle: 'Black & Grey Realism',
    defaultSize: 'Detailed Half Sleeve (From R1,500)',
  },
  {
    id: 'portrait-elder',
    title: 'Chiaroscuro Elder Portrait',
    category: 'Portraits',
    placement: 'Outer Shoulder & Bicep',
    sessionNotes: 'Lifelike expression rendered with soft tonal transitions and deep low-key shadow contrast.',
    startingTier: 'From R2,000',
    imageSrc: '/src/assets/images/gallery_portrait_1797341174967.jpg',
    imageAlt: 'Black and grey portrait tattoo on shoulder showing detailed facial shading',
    aspectClass: 'aspect-[4/3] lg:aspect-[3/4]',
    gridSpanClass: 'lg:col-span-5',
    defaultStyle: 'Portrait Tattoos',
    defaultSize: 'Portraits (From R2,000)',
  },
  {
    id: 'fine-detail-botanical',
    title: 'Botanical Sacred Geometry',
    category: 'Fine Detail',
    placement: 'Inner Forearm',
    sessionNotes: 'Single-needle linework paired with precision stipple shading and geometric symmetry.',
    startingTier: 'From R400',
    imageSrc: '/src/assets/images/gallery_fine_detail_1797341170563.jpg',
    imageAlt: 'Fine-detail botanical and geometric blackwork tattoo on forearm',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-4',
    defaultStyle: 'Fine-Detail Tattoos',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'sleeve-baroque',
    title: 'Architectural & Baroque Sleeve',
    category: 'Sleeves',
    placement: 'Half Sleeve to Forearm',
    sessionNotes: 'Continuous anatomical wrapping combining vaulted stone motifs, scrollwork, and realism.',
    startingTier: 'From R600',
    imageSrc: '/src/assets/images/gallery_sleeve_1797341171932.jpg',
    imageAlt: 'Full black and grey architectural sleeve tattoo wrapping around arm',
    aspectClass: 'aspect-[4/3] lg:aspect-[3/4]',
    gridSpanClass: 'lg:col-span-4',
    defaultStyle: 'Sleeve Tattoos',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'custom-phoenix-flash',
    title: 'Bespoke Ink & Gold Study',
    category: 'Custom Artwork',
    placement: 'Back, Rib, or Forearm Custom Piece',
    sessionNotes: 'Original hand-drawn studio concepts tailored specifically to your body contour before stenciling.',
    startingTier: 'Custom Consultation',
    imageSrc: '/src/assets/images/gallery_custom_art_1797341171791.jpg',
    imageAlt: 'Original custom phoenix tattoo artwork sketch with brass rotary machine and sterile needles',
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-4',
    defaultStyle: 'Custom Artwork',
    defaultSize: 'Medium Tattoos (From R400)',
  },
] as const;

export const STUDIO_LOCATIONS: readonly StudioLocation[] = [
  {
    id: 'vosloorus-thokoza',
    label: 'OFFICE 1 · GAUTENG',
    officeName: 'Vosloorus & Thokoza Studio',
    cityTag: 'Vosloorus / Thokoza',
    verbatimAddress: '1287 Mokgako Street, Vosloorus, 6800 Ramanotsi Street, Thokoza.',
    hoursNote: 'Open by appointment · Walk-in consultations welcome via WhatsApp notice.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=1287+Mokgako+Street+Vosloorus+6800+Ramanotsi+Street+Thokoza',
  },
  {
    id: 'mbombela',
    label: 'OFFICE 2 · MPUMALANGA',
    officeName: 'Mbombela Central Studio',
    cityTag: 'Mbombela Central',
    verbatimAddress: 'Unit 110A, Belmont Villas, Samora Machel Drive, Mbombela Central, Mbombela, 1200.',
    hoursNote: 'Open by appointment · Suite 110A, Belmont Villas.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Unit+110A+Belmont+Villas+Samora+Machel+Drive+Mbombela+Central+Mbombela+1200',
  },
] as const;

export const TATTOO_STYLES = [
  'Black & Grey Realism',
  'Fine-Detail Tattoos',
  'Portrait Tattoos',
  'Sleeve Tattoos',
  'Custom Artwork',
] as const;

export const TATTOO_PLACEMENTS = [
  'Forearm',
  'Upper Arm / Bicep',
  'Half Sleeve',
  'Full Arm Sleeve',
  'Shoulder',
  'Chest',
  'Full Back',
  'Leg / Calf',
  'Wrist / Ankle',
  'Other (Specify in notes)',
] as const;

export const APPROXIMATE_SIZES = [
  'Small Tattoos (From R250)',
  'Medium Tattoos (From R400)',
  'Half Sleeve (From R600)',
  'Detailed Half Sleeve (From R1,500)',
  'Portraits (From R2,000)',
  'Full Back (From R5,000)',
] as const;

export type FlashCategory =
  | 'All Designs'
  | 'Botanical & Celestial'
  | 'Mythology & Warriors'
  | 'Wildlife & Travel'
  | 'Anime & Illustration';

export interface FlashDesign {
  id: string;
  title: string;
  category: Exclude<FlashCategory, 'All Designs'>;
  technique: string;
  recommendedPlacement: string;
  imageSrc: string;
  imageAlt: string;
  defaultStyle: string;
  defaultPlacement: string;
  defaultSize: string;
}

export const FLASH_CATEGORIES: readonly FlashCategory[] = [
  'All Designs',
  'Botanical & Celestial',
  'Mythology & Warriors',
  'Wildlife & Travel',
  'Anime & Illustration',
] as const;

export const FLASH_DESIGNS: readonly FlashDesign[] = [
  {
    id: 'flash-tiger-palm',
    title: 'Bengal Tiger & Palm Linework',
    category: 'Wildlife & Travel',
    technique: 'Fine Line & Fur Texture',
    recommendedPlacement: 'Forearm · Calf · Shoulder',
    imageSrc: '/assets/aistudio/1797348876035_3944252e.jpg',
    imageAlt: 'Black ink tattoo stencil drawing of a tiger framed by palm fronds',
    defaultStyle: 'Black & Grey Realism',
    defaultPlacement: 'Forearm',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'flash-crescent-moth',
    title: 'Crescent Moth & Mandala',
    category: 'Botanical & Celestial',
    technique: 'Stipple Shading & Symmetry',
    recommendedPlacement: 'Sternum · Spine · Forearm',
    imageSrc: '/assets/aistudio/1797348862925_50ad185e.jpg',
    imageAlt: 'Symmetrical moth tattoo flash design with crescent moon and ornamental mandala dotwork',
    defaultStyle: 'Fine-Detail Tattoos',
    defaultPlacement: 'Forearm',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'flash-compass-travel',
    title: 'Compass, Coordinates & Globe',
    category: 'Wildlife & Travel',
    technique: 'Nautical Linework & Map Detail',
    recommendedPlacement: 'Half Sleeve · Outer Forearm',
    imageSrc: '/assets/aistudio/1797348883115_ca9e53e7.jpg',
    imageAlt: 'Custom tattoo sleeve sketch featuring compass rose, rope, world globe, airplane, and mountains',
    defaultStyle: 'Sleeve Tattoos',
    defaultPlacement: 'Half Sleeve',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'flash-shinobi-crows',
    title: 'Shinobi Portrait & Crows',
    category: 'Anime & Illustration',
    technique: 'Manga Fine Line & Stipple',
    recommendedPlacement: 'Forearm · Bicep · Calf',
    imageSrc: '/assets/aistudio/1797348887078_65b0a0ea.jpg',
    imageAlt: 'Anime character and crow flock blackwork tattoo illustration design',
    defaultStyle: 'Custom Artwork',
    defaultPlacement: 'Forearm',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'flash-butterfly-rose',
    title: 'Monarch Butterfly & Rose',
    category: 'Botanical & Celestial',
    technique: 'Soft Black & Grey Wash',
    recommendedPlacement: 'Forearm · Thigh · Shoulder',
    imageSrc: '/assets/aistudio/1797348871619_94683a8e.jpg',
    imageAlt: 'Black and grey shaded butterfly between daisy and rose blooms tattoo design',
    defaultStyle: 'Fine-Detail Tattoos',
    defaultPlacement: 'Forearm',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'flash-celestial-wildflowers',
    title: 'Luna Moth & Wildflowers',
    category: 'Botanical & Celestial',
    technique: 'Botanical Ink & Dotwork Moon',
    recommendedPlacement: 'Upper Arm · Rib · Thigh',
    imageSrc: '/assets/aistudio/1797348865943_5738b581.jpg',
    imageAlt: 'Botanical wildflower and moth tattoo flash with stippled crescent moon and stars',
    defaultStyle: 'Fine-Detail Tattoos',
    defaultPlacement: 'Upper Arm / Bicep',
    defaultSize: 'Medium Tattoos (From R400)',
  },
  {
    id: 'flash-spartan-spear',
    title: 'Spartan Commander & Spear',
    category: 'Mythology & Warriors',
    technique: 'High-Contrast Greek Realism',
    recommendedPlacement: 'Upper Arm · Chest · Calf',
    imageSrc: '/assets/aistudio/1797348858881_b30d3ac0.jpg',
    imageAlt: 'Classical Greek Spartan warrior in plumed helmet holding spear tattoo design',
    defaultStyle: 'Black & Grey Realism',
    defaultPlacement: 'Upper Arm / Bicep',
    defaultSize: 'Detailed Half Sleeve (From R1,500)',
  },
  {
    id: 'flash-spartan-sentinel',
    title: 'Spartan Sentinel & Shields',
    category: 'Mythology & Warriors',
    technique: 'Cross-Hatch & Stipple Ink',
    recommendedPlacement: 'Half Sleeve · Full Back · Thigh',
    imageSrc: '/assets/aistudio/1797348868774_5afbf00e.jpg',
    imageAlt: 'Stippled Spartan warrior with spear, lambda shields, and birds against halo moon',
    defaultStyle: 'Sleeve Tattoos',
    defaultPlacement: 'Half Sleeve',
    defaultSize: 'Detailed Half Sleeve (From R1,500)',
  },
] as const;

export const COMPLETED_WORK: readonly CompletedWorkItem[] = [
  {
    id: 'work-tiger-full-back',
    title: 'Roaring Tiger & Bamboo Full Back',
    styleLabel: 'Black & Grey Realism · Full Back',
    placement: 'Full Back Canvas',
    notes: 'Completed studio full-back realism piece featuring fur texture, bamboo negative-space shading, and fierce facial depth.',
    imageSrc: '/assets/aistudio/Screenshot_20261215_173329_Lite_30afce41.jpg',
    imageAlt: 'Completed full back black and grey roaring tiger tattoo with bamboo foliage',
    imageClassName: 'object-cover object-[50%_54%] scale-[1.03]',
    defaultStyle: 'Black & Grey Realism',
    defaultPlacement: 'Full Back',
    defaultSize: 'Full Back (From R5,000)',
  },
  {
    id: 'work-praying-hands',
    title: 'Praying Hands, Rosary & Rays',
    styleLabel: 'Black & Grey Realism · Shoulder',
    placement: 'Upper Arm & Deltoid',
    notes: 'Soft cloud shading and radiating light beams framing detailed praying hands and rosary beads.',
    imageSrc: '/assets/aistudio/1797348775318_b8c74593.jpg',
    imageAlt: 'Completed upper arm tattoo of praying hands holding rosary beads surrounded by clouds and rays',
    defaultStyle: 'Black & Grey Realism',
    defaultPlacement: 'Upper Arm / Bicep',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'work-sunset-palm-family',
    title: 'Father & Child Sunset Horizon',
    styleLabel: 'Custom Realism · Forearm',
    placement: 'Outer Forearm',
    notes: 'Silhouette tribute beneath a shaded palm tree and coastal sunset reflection.',
    imageSrc: '/assets/aistudio/1797348824215_592172ac.jpg',
    imageAlt: 'Completed forearm tattoo showing palm tree, sunset, and father holding child walking by ocean',
    defaultStyle: 'Custom Artwork',
    defaultPlacement: 'Forearm',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'work-faith-script-full',
    title: 'Faith Over Fears & Rose Sleeve',
    styleLabel: 'Script & Floral Shading · Forearm',
    placement: 'Full Forearm',
    notes: 'Bold custom script lettering reading "Let your Faith be bigger than your Fears" integrated with shaded roses.',
    imageSrc: '/assets/aistudio/1797348747929_74593d48.jpg',
    imageAlt: 'Completed forearm tattoo with script lettering Let your Faith be bigger than your Fears and shaded roses',
    defaultStyle: 'Sleeve Tattoos',
    defaultPlacement: 'Forearm',
    defaultSize: 'Half Sleeve (From R600)',
  },
  {
    id: 'work-faith-script-detail',
    title: 'Rose & Lettering Texture Detail',
    styleLabel: 'Lettering & Stipple · Forearm',
    placement: 'Inner Forearm',
    notes: 'Close-up healed ink saturation showing smooth rose petal gradients and crisp script contrast.',
    imageSrc: '/assets/aistudio/1797348750280_f7503da1.jpg',
    imageAlt: 'Close-up detail of completed script tattoo and black and grey shaded roses on forearm',
    defaultStyle: 'Custom Artwork',
    defaultPlacement: 'Forearm',
    defaultSize: 'Medium Tattoos (From R400)',
  },
] as const;
