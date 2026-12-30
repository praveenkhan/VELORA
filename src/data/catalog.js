import brandStoryImg from '../assets/brand-story.jpg'
import collectionMenImg from '../assets/collection-men.jpg'
import collectionWomenImg from '../assets/collection-women.jpg'
import menBannerImg from '../assets/men-collection-banner.jpg'
import boxyHoodieImg from '../assets/product-boxy-hoodie.jpg'
import cargoPantsImg from '../assets/product-cargo-pants.jpg'
import denimJacketImg from '../assets/product-denim-jacket.jpg'
import essentialDressImg from '../assets/product-essential-dress.jpg'
import oversizedTeeImg from '../assets/product-oversized-tee.jpg'
import premiumTeeImg from '../assets/product-premium-tee.jpg'
import relaxedShirtImg from '../assets/product-relaxed-shirt.jpg'
import straightJeansImg from '../assets/product-straight-jeans.jpg'
import taperedJeansImg from '../assets/product-tapered-jeans.jpg'
import utilityOvershirtImg from '../assets/product-utility-overshirt.jpg'
import blackJeansImg from '../assets/product-womens-black-jeans.jpg'
import loungePantsImg from '../assets/product-womens-lounge-pants.jpg'
import mockNeckTopImg from '../assets/product-womens-mock-top.jpg'
import shirtDressImg from '../assets/product-womens-shirt-dress.jpg'
import everydayTopImg from '../assets/product-womens-top.jpg'
import wideLegJeansImg from '../assets/product-womens-wide-jeans.jpg'
import zipHoodieImg from '../assets/product-womens-zip-hoodie.jpg'
import womenBannerImg from '../assets/women-collection-banner.jpg'
import { BEST_SELLERS_PRODUCTS } from './bestSellers'
import { MENS_PRODUCTS } from './mensCollection'
import { NEW_ARRIVALS_PRODUCTS } from './products'
import { WOMENS_PRODUCTS } from './womensCollection'

export const PRODUCT_SIZES = ['XS', 'S', 'M', 'L', 'XL']

export const PRODUCT_IMAGE_ASSETS = {
  oversizedTee: oversizedTeeImg,
  relaxedShirt: relaxedShirtImg,
  straightJeans: straightJeansImg,
  womensTop: everydayTopImg,
  everydayTop: everydayTopImg,
  premiumBasicTee: premiumTeeImg,
  relaxedCargoPants: cargoPantsImg,
  denimJacket: denimJacketImg,
  essentialDress: essentialDressImg,
  utilityOvershirt: utilityOvershirtImg,
  taperedJeans: taperedJeansImg,
  boxyHoodie: boxyHoodieImg,
  wideLegJeans: wideLegJeansImg,
  zipHoodie: zipHoodieImg,
  mockNeckTop: mockNeckTopImg,
  shirtDress: shirtDressImg,
  blackJeans: blackJeansImg,
  loungePants: loungePantsImg,
}

const PRODUCT_METADATA = {
  'men-essential-oversized-tshirt': {
    collection: 'men',
    category: 'T-Shirts',
    description:
      'Cut from substantial 280gsm organic combed jersey, the Essential Oversized T-Shirt delivers an architectural boxy drape with dropped shoulders, a thick ribbed collar, and VELORA’s signature tonal hem tab.',
    material: '100% Organic Heavyweight Cotton Jersey (280 GSM)',
    fit: 'Boxy Oversized Fit — Dropped shoulders with generous chest volume',
    care: 'Machine wash cold inside out on gentle cycle. Lay flat or hang dry. Do not tumble dry.',
    detailPosition: 'center 42%',
  },
  'men-urban-relaxed-shirt': {
    collection: 'men',
    category: 'Shirts',
    description:
      'Designed as an effortless layering staple, the Urban Relaxed Shirt blends clean tailoring with utility structure in breathable brushed cotton twill finished with matte tonal buttons.',
    material: '100% Brushed Cotton Twill (240 GSM)',
    fit: 'Relaxed Layering Fit — True to size with slightly dropped shoulder seam',
    care: 'Machine wash cold with similar colors. Line dry in shade. Warm iron if needed.',
    detailPosition: 'center 38%',
  },
  'men-classic-straight-jeans': {
    collection: 'men',
    category: 'Jeans',
    description:
      'Constructed from 13.5oz rigid-feel cotton denim with an authentic charcoal garment wash, the Classic Straight Jeans balance clean vertical lines with broken-in everyday comfort.',
    material: '100% Ring-Spun Cotton Denim (13.5 oz)',
    fit: 'Classic Straight Leg — Mid-rise waist with clean straight fall to the shoe',
    care: 'Wash sparingly in cold water inside out. Hang dry to preserve wash depth.',
    detailPosition: 'center 30%',
  },
  'men-relaxed-fit-cargo-pants': {
    collection: 'men',
    category: 'Casual Wear',
    description:
      'Minimalist utilitarian tailoring meets everyday comfort. Built in crisp matte cotton ripstop with streamlined flat bellow pockets and reinforced knee articulation.',
    material: '98% Cotton Ripstop, 2% Elastane',
    fit: 'Relaxed Tapered Fit — Roomy thigh with clean ankle drape',
    care: 'Machine wash cold. Do not bleach. Tumble dry low or hang dry.',
    detailPosition: 'center 35%',
  },
  'men-premium-basic-tee': {
    collection: 'men',
    category: 'T-Shirts',
    description:
      'An everyday foundation piece engineered for longevity. Pre-shrunk double-knit cotton keeps its crisp neckline and smooth matte surface wash after wash.',
    material: '100% Supima Combed Cotton (240 GSM)',
    fit: 'Relaxed Regular Fit — Clean structured drape through torso',
    care: 'Machine wash cold gentle cycle. Do not bleach. Hang dry.',
    detailPosition: 'center 42%',
  },
  'men-structured-poplin-overshirt': {
    collection: 'men',
    category: 'Shirts',
    description:
      'Crisp short-sleeve cotton poplin overshirt featuring dual flap chest pockets, a concealed placket, and boxy modern proportions built to layer effortlessly over tees.',
    material: '100% High-Density Cotton Poplin',
    fit: 'Boxy Cropped Fit — Structured square shoulder and clean straight hem',
    care: 'Machine wash cold. Steam or press on medium heat. Hang dry.',
    detailPosition: 'center 40%',
  },
  'men-vintage-tapered-jeans': {
    collection: 'men',
    category: 'Jeans',
    description:
      'Stone-washed indigo-slate denim cut with relaxed upper room that tapers gently toward the cuff for clean sneaker stacking and effortless daily wear.',
    material: '100% Cotton Vintage-Wash Denim (13 oz)',
    fit: 'Relaxed Tapered Fit — Comfortable seat with narrowed ankle opening',
    care: 'Wash cold separately inside out. Line dry away from direct heat.',
    detailPosition: 'center 28%',
  },
  'men-heavyweight-boxy-hoodie': {
    collection: 'men',
    category: 'Casual Wear',
    description:
      'Cut from lofty 460gsm brushed French terry, this drawcord-free boxy pullover features a double-layered structured hood, wide ribbed trims, and unmistakable streetwear presence.',
    material: '85% Organic Cotton, 15% Recycled Polyester Terry (460 GSM)',
    fit: 'Boxy Streetwear Fit — Cropped length with wide chest and drop shoulder',
    care: 'Machine wash cold inside out. Reshape and dry flat.',
    detailPosition: 'center 48%',
  },
  'everyday-denim-jacket': {
    collection: 'men',
    category: 'Casual Wear',
    description:
      'A modern reinterpretation of the classic trucker silhouette in heavyweight slate-washed black denim, detailed with custom matte hardware and a clean boxy cut.',
    material: '100% Heavyweight Cotton Denim (14 oz)',
    fit: 'Boxy Structured Fit — Sits cleanly at the hip with layering room',
    care: 'Spot clean or wash cold inside out only when necessary. Line dry.',
    detailPosition: 'center 42%',
  },
  'women-everyday-top': {
    collection: 'women',
    category: 'Tops',
    description:
      'An elevated warm-ivory essential crafted from smooth heavyweight cotton jersey, featuring half-length sleeves, a structured ribbed neckline, and an effortless boxy cut.',
    material: '100% Combed Organic Cotton (260 GSM)',
    fit: 'Relaxed Boxy Fit — Wide sleeve drape with crisp hip-length hem',
    care: 'Machine wash cold with like colors. Lay flat or hang dry.',
    detailPosition: 'center 44%',
  },
  'women-essential-dress': {
    collection: 'women',
    category: 'Dresses',
    description:
      'Architectural ease in a single silhouette. Knitted from substantial cotton-modal rib that drapes smoothly without clinging, designed to pair effortlessly with sneakers or layers.',
    material: '92% Organic Cotton, 8% Elastane Structured Rib Knit',
    fit: 'Straight Column Fit — Relaxed through waist and hip, midi length',
    care: 'Machine wash cold gentle cycle in garment bag. Dry flat.',
    detailPosition: 'center 45%',
  },
  'women-high-rise-wide-jeans': {
    collection: 'women',
    category: 'Jeans',
    description:
      'Vintage-washed indigo denim tailored with a flattering high waist and fluid wide leg that lengthens the silhouette while keeping everyday movement effortless.',
    material: '100% Non-Stretch Cotton Denim (12.5 oz)',
    fit: 'High-Rise Wide Leg — Fitted through the waist, relaxed full-length drape',
    care: 'Machine wash cold inside out. Hang dry.',
    detailPosition: 'center 26%',
  },
  'women-cropped-boxy-zip-hoodie': {
    collection: 'women',
    category: 'Casual Wear',
    description:
      'Crafted from dense brushed ivory fleece with a matte charcoal metal zip, structured double hood, and clean cropped ribbing designed for layered everyday styling.',
    material: '88% Cotton, 12% Polyester Heavy Fleece (420 GSM)',
    fit: 'Cropped Boxy Fit — Sits neatly at the high waist with dropped sleeves',
    care: 'Zip closed before washing cold inside out. Lay flat to dry.',
    detailPosition: 'center 46%',
  },
  'women-structured-mock-neck-top': {
    collection: 'women',
    category: 'Tops',
    description:
      'Fine heavyweight ribbed jersey meets minimalist streetwear proportion in a refined charcoal mock-neck long-sleeve top built for solo wear or sharp under-layering.',
    material: '95% Cotton, 5% Elastane Fine Rib (270 GSM)',
    fit: 'Relaxed Tailored Fit — Gentle skimming cut with structured mock collar',
    care: 'Machine wash cold gentle cycle. Do not tumble dry.',
    detailPosition: 'center 44%',
  },
  'women-minimalist-shirt-dress': {
    collection: 'women',
    category: 'Dresses',
    description:
      'Crisp charcoal cotton poplin shaped into an effortless midi shirt dress featuring a concealed placket, dropped shoulders, and an adjustable self-fabric waist tie.',
    material: '100% Compact Cotton Poplin',
    fit: 'Relaxed Belted Fit — Adjustable waist definition with fluid midi skirt',
    care: 'Machine wash cold gentle cycle. Hang dry and steam lightly.',
    detailPosition: 'center 42%',
  },
  'women-relaxed-straight-black-jeans': {
    collection: 'women',
    category: 'Jeans',
    description:
      'Garment-washed black straight denim with a clean vintage fade, soft hand-feel, and classic five-pocket utility crafted for year-round rotation.',
    material: '99% Organic Cotton, 1% Elastane Denim (12.5 oz)',
    fit: 'High-Rise Straight Fit — Effortless straight line from hip to ankle',
    care: 'Machine wash cold inside out with dark colors. Line dry.',
    detailPosition: 'center 28%',
  },
  'women-tailored-track-lounge-pants': {
    collection: 'women',
    category: 'Casual Wear',
    description:
      'Loungewear elevated with tailored front pintuck seams and brushed matte charcoal fleece—offering sneaker-ready polish without sacrificing soft comfort.',
    material: '85% Combed Cotton, 15% Recycled Polyester Brushed Fleece',
    fit: 'Relaxed Wide-Leg Fit — Elasticated waist with structured front crease',
    care: 'Machine wash cold inside out. Dry flat.',
    detailPosition: 'center 32%',
  },
}

const HOMEPAGE_ID_ALIASES = {
  'essential-oversized-tshirt': 'men-essential-oversized-tshirt',
  'urban-relaxed-shirt': 'men-urban-relaxed-shirt',
  'classic-straight-jeans': 'men-classic-straight-jeans',
  'everyday-womens-top': 'women-everyday-top',
  'premium-basic-tee': 'men-premium-basic-tee',
  'relaxed-fit-cargo-pants': 'men-relaxed-fit-cargo-pants',
  'womens-essential-dress': 'women-essential-dress',
}

function buildProductRecord(rawProduct) {
  const canonicalId = HOMEPAGE_ID_ALIASES[rawProduct.id] || rawProduct.id
  const meta = PRODUCT_METADATA[canonicalId] || {
    collection: 'men',
    category: rawProduct.category || 'Essentials',
    description:
      'Designed in line with VELORA’s modern streetwear philosophy—combining crisp silhouettes, elevated materials, and everyday comfort.',
    material: '100% Premium Combed Cotton',
    fit: 'Modern Relaxed Fit',
    care: 'Machine wash cold. Hang dry.',
    detailPosition: 'center 40%',
  }

  const primaryImage = PRODUCT_IMAGE_ASSETS[rawProduct.imageKey]
  const editorialImage =
    meta.collection === 'women' ? collectionWomenImg : collectionMenImg
  const campaignBanner =
    meta.collection === 'women' ? womenBannerImg : menBannerImg

  return {
    ...rawProduct,
    id: canonicalId,
    collection: meta.collection,
    category: rawProduct.category || meta.category,
    description: meta.description,
    material: meta.material,
    fit: meta.fit,
    care: meta.care,
    sizes: PRODUCT_SIZES,
    primaryImage,
    gallery: [
      {
        id: 'studio',
        label: 'Studio View',
        src: primaryImage,
        alt: rawProduct.imageAlt,
        zoomScale: 1,
        objectPosition: 'center 12%',
      },
      {
        id: 'detail',
        label: 'Fabric & Detail',
        src: primaryImage,
        alt: `${rawProduct.name} close-up fabric and construction detail`,
        zoomScale: 1.55,
        objectPosition: meta.detailPosition,
      },
      {
        id: 'editorial',
        label: 'Editorial Styling',
        src: editorialImage,
        alt: `VELORA ${meta.collection === 'women' ? "Women's" : "Men's"} editorial lookbook styling`,
        zoomScale: 1,
        objectPosition: 'center 20%',
      },
      {
        id: 'campaign',
        label: 'Campaign Look',
        src: meta.collection === 'women' ? brandStoryImg : campaignBanner,
        alt: `VELORA campaign look featuring modern ${meta.collection === 'women' ? "women's" : "men's"} streetwear essentials`,
        zoomScale: 1,
        objectPosition: meta.collection === 'women' ? 'center 20%' : '76% 20%',
      },
    ],
  }
}

const CATALOG_MAP = new Map()

;[
  ...MENS_PRODUCTS,
  ...WOMENS_PRODUCTS,
  ...NEW_ARRIVALS_PRODUCTS,
  ...BEST_SELLERS_PRODUCTS,
].forEach((item) => {
  const canonicalId = HOMEPAGE_ID_ALIASES[item.id] || item.id
  if (!CATALOG_MAP.has(canonicalId)) {
    CATALOG_MAP.set(canonicalId, buildProductRecord(item))
  }
})

export function resolveCanonicalProductId(productId) {
  return HOMEPAGE_ID_ALIASES[productId] || productId
}

export function getProductById(productId) {
  if (!productId) return null
  const canonicalId = resolveCanonicalProductId(productId)
  return CATALOG_MAP.get(canonicalId) || null
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return []
  const allProducts = Array.from(CATALOG_MAP.values())

  const sameCollectionSameCategory = allProducts.filter(
    (item) =>
      item.id !== product.id &&
      item.collection === product.collection &&
      item.category === product.category,
  )

  const sameCollectionOtherCategory = allProducts.filter(
    (item) =>
      item.id !== product.id &&
      item.collection === product.collection &&
      item.category !== product.category,
  )

  const otherCollection = allProducts.filter(
    (item) => item.id !== product.id && item.collection !== product.collection,
  )

  return [
    ...sameCollectionSameCategory,
    ...sameCollectionOtherCategory,
    ...otherCollection,
  ].slice(0, limit)
}
