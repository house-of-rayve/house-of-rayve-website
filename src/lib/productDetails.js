// Product page details from the RAYVE product sheet ("Rayve 3 product details"): the full specification list and
// care notes for each frame, keyed by slug. Frames without an entry fall back to the fields stored on the product.

const CARE = [
  "Clean gently using a soft microfiber cloth to maintain lens clarity.",
  "Store in the protective case when not in use to prevent scratches and damage.",
  "Avoid exposure to excessive heat, harsh chemicals and abrasive surfaces.",
  "Handle with both hands to maintain the frame’s original shape and alignment.",
];

export const PRODUCT_DETAILS = {
  nobel: {
    specs: [
      ["Frame material", "Metal"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Fit", "Unisex"],
      ["Weight", "27.3 g"],
      ["Frame width", "138 mm"],
      ["Lens width", "52 mm"],
      ["Lens height", "34 mm"],
      ["Bridge width", "19 mm"],
      ["Temple length", "140 mm"],
    ],
    care: CARE,
  },
  fiero: {
    specs: [
      ["Frame shape", "Rectangle (rimless)"],
      ["Lens type", "UV400 (blocks 100% UVA & UVB)"],
      ["Hinges", "Spring hinges"],
      ["Fit", "Medium"],
      ["Weight", "30 g"],
      ["Suits face shapes", "Round, oval and heart"],
      ["Lens width", "57 mm"],
      ["Lens height", "38.5 mm"],
      ["Bridge width", "17 mm"],
      ["Temple length", "140 mm"],
    ],
    care: [...CARE.slice(0, 3), "Handle with both hands and avoid applying pressure directly to the rimless lenses."],
  },
  bravo: {
    specs: [
      ["Frame material", "Acetate"],
      ["Frame shape", "Geometric (full rim)"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Lens type", "UV400 protection"],
      ["Lens features", "Scratch resistance & clear vision"],
      ["Fit", "Unisex"],
      ["Weight", "38.5 g"],
      ["Frame width", "146 mm"],
      ["Lens width", "51 mm"],
      ["Lens height", "47 mm"],
      ["Bridge width", "21 mm"],
      ["Temple length", "147 mm"],
    ],
    care: CARE,
  },
  // Added December 2026 from the pending SKU catalogue. `uvConfirmed: false`: the catalogue gives no UV rating for these
  // frames, so their pages don't state one. Once the client confirms it, add a "Lens type" line and drop the flag.
  marbella: {
    uvConfirmed: false,
    specs: [
      ["Frame shape", "Oval (full rim)"],
      ["Frame material", "PC + CP"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Fit", "Unisex"],
      ["Weight", "32 g"],
      ["Frame width", "145 mm"],
      ["Lens width", "53 mm"],
      ["Lens height", "38 mm"],
      ["Bridge width", "21 mm"],
      ["Temple length", "150 mm"],
    ],
    care: CARE,
  },
  osuna: {
    uvConfirmed: false,
    // Bridge left out: the catalogue says 20 mm, the temple print in the photos says 28 mm
    specs: [
      ["Frame shape", "Rectangle (chunky full rim)"],
      ["Frame material", "Polycarbonate (PC)"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Fit", "Unisex"],
      ["Weight", "40 g"],
      ["Frame width", "143 mm"],
      ["Lens width", "42 mm"],
      ["Lens height", "30 mm"],
      ["Temple length", "138 mm"],
    ],
    care: CARE,
  },
  rey: {
    uvConfirmed: false,
    specs: [
      ["Frame shape", "Rectangle (full rim)"],
      ["Frame material", "PC + CP"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Fit", "Unisex"],
      ["Weight", "31.5 g"],
      ["Frame width", "145 mm"],
      ["Lens width", "61 mm"],
      ["Lens height", "43 mm"],
      ["Bridge width", "21 mm"],
      ["Temple length", "142 mm"],
    ],
    care: CARE,
  },
  sevilla: {
    uvConfirmed: false,
    // Fit, frame width and lens height are missing from the catalogue
    specs: [
      ["Frame shape", "Slim oval (full rim)"],
      ["Frame material", "Polycarbonate (PC)"],
      ["Lens material", "Acrylic (AC)"],
      ["Weight", "21 g"],
      ["Lens width", "53 mm"],
      ["Bridge width", "19 mm"],
      ["Temple length", "145 mm"],
    ],
    care: CARE,
  },
  valencia: {
    uvConfirmed: false,
    specs: [
      ["Frame shape", "Soft rectangle (full rim)"],
      ["Frame material", "Polycarbonate (PC)"],
      ["Lens material", "Polycarbonate (PC)"],
      ["Fit", "Unisex"],
      ["Weight", "26 g"],
      ["Frame width", "144 mm"],
      ["Lens width", "48 mm"],
      ["Lens height", "34 mm"],
      ["Bridge width", "22 mm"],
      ["Temple length", "143 mm"],
    ],
    care: CARE,
  },
};

export const CARE_INTRO = "Keep your RAYVE frames looking their best with a little everyday care.";
