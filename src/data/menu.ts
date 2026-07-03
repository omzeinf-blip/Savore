import { Dish } from "@/types";
import { IMAGES } from "@/lib/images";

export const menu: Dish[] = [
  {
    id: "am-1",
    name: "Sea Urchin, Yuzu Air",
    description: "Hokkaido uni, brown butter brioche crumb, citrus veil",
    price: "28",
    category: "Amuse-Bouche",
    image: IMAGES.dish4,
  },
  {
    id: "fr-1",
    name: "Heirloom Beet, Aged Chèvre",
    description: "Slow-roasted beets, whipped goat cheese, walnut soil, sherry",
    price: "34",
    category: "First",
    image: IMAGES.dish5,
  },
  {
    id: "fr-2",
    name: "Hand-Cut Tagliolini, Black Truffle",
    description: "Cultured butter, parmigiano fonduta, fresh Périgord truffle",
    price: "42",
    category: "First",
    image: IMAGES.dish2,
    signature: true,
  },
  {
    id: "mn-1",
    name: "Dry-Aged Wagyu, Bordelaise",
    description: "45-day dry-aged striploin, smoked marrow, red wine reduction",
    price: "96",
    category: "Main",
    image: IMAGES.dish1,
    signature: true,
  },
  {
    id: "mn-2",
    name: "Line-Caught Turbot",
    description: "Champagne beurre blanc, sea grapes, brown butter potato",
    price: "78",
    category: "Main",
    image: IMAGES.dish3,
  },
  {
    id: "mn-3",
    name: "Squab en Croûte",
    description: "Foie gras farce, morel jus, roasted stone fruit",
    price: "84",
    category: "Main",
    image: IMAGES.dish6,
  },
  {
    id: "ds-1",
    name: "Valrhona 72%, Smoked Salt",
    description: "Dark chocolate delice, olive oil crumble, cherry gastrique",
    price: "22",
    category: "Dessert",
    image: IMAGES.dessert1,
  },
  {
    id: "wp-1",
    name: "Sommelier's Pairing",
    description: "Five-course reserve pairing curated tableside",
    price: "120",
    category: "Wine Pairing",
    image: IMAGES.wine,
  },
];

export const categories = ["Amuse-Bouche", "First", "Main", "Dessert", "Wine Pairing"] as const;
