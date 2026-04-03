const products = [
  {
    id: 1,
    name: "Velvet Lounge Chair",
    price: 8999,
    category: "Chair",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSzUENwxYUr82XIdPBSIY8mjBFgAi_1B18B5wqF2vPUOggt-YIo969i9dnClusB1O8SqLbCcz1ZKOuq5-h1EhTtjzWgC2tDvCsqqIto8E6K",
    description: "Elegant velvet lounge chair with premium comfort and modern design."
  },
  {
    id: 2,
    name: "Marble Coffee Table",
    price: 12490,
    category: "Table",
    image: "https://m.media-amazon.com/images/I/715++v7L9mL._AC_UF894,1000_QL80_.jpg",
    description: "Luxurious marble top coffee table with sleek metallic legs."
  },
  {
    id: 3,
    name: "Scandinavian Sofa",
    price: 18999,
    category: "Sofa",
    image: "https://sohnne.com/wp-content/uploads/2023/10/image-109.png",
    description: "Minimalist Scandinavian style sofa with clean lines and comfort."
  },
  {
    id: 4,
    name: "Oak Dining Set",
    price: 24600,
    category: "Dining",
    image: "https://craftersandweavers.com/cdn/shop/files/19_700x700.png?v=1760678545",
    description: "Solid oak wood dining set with timeless craftsmanship."
  },
  {
    id: 5,
    name: "Magnus 3 Door Engineered Wood Wardrobe",
    price: 30500,
    category: "Wardrobe",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/Magnus_3D_WRB_LS01_500x@2x.jpg?v=1763717177",
    description: "Spacious 3-door wardrobe with modern engineered wood finish."
  },
  {
    id: 6,
    name: "Orval 4 Seater Dining Set",
    price: 24500,
    category: "Dining",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/ORVAL4SEATERDININGKITLS_500x@2x.jpg?v=1732873601",
    description: "Stylish 4 seater dining set perfect for family gatherings."
  },
  {
    id: 7,
    name: "Futon Sofa Bed",
    price: 35800,
    category: "Sofa",
    image: "https://i5.walmartimages.com/seo/Muumblus-Small-Foldable-Loveseat-2-Seater-Convertible-Futon-Sofa-Bed-Adjustable-Backrest-Velvet-Couch-Black_b0366073-0717-4e27-9ee0-626124e7f959.0192948bf5e89fafebc1658b3753975a.jpeg",
    description: "Versatile futon sofa bed that converts easily for guests."
  },
  {
    id: 8,
    name: "Portland LHS Sofa With Lounger & Storage",
    price: 72900,
    category: "Sofa",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/FLSFPORTLANDSBLBWN_Portland_03_500x@2x.jpg?v=1712388879",
    description: "Luxurious LHS sofa with lounger and built-in storage."
  },
  {
    id: 9,
    name: "Trundle Bed",
    price: 37799,
    category: "Bed",
    image: "https://images-cdn.ubuy.co.in/667d3b4ad879fa79496f92ef-max-lily-solid-wood-twin-size-trundle.jpg",
    description: "Space-saving trundle bed ideal for kids room or guests."
  },
  {
    id: 10,
    name: "Harper 3 Seater Fabric Sofa",
    price: 34900,
    category: "Sofa",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/HARPER3STRLS1_500x@2x.jpg?v=1722236023",
    description: "Comfortable 3 seater fabric sofa with modern appeal."
  },
  {
    id: 11,
    name: "Kingsley Solid Wood Side Table with Magazine Rack",
    price: 5900,
    category: "Table",
    image: "https://www.nilkamalhomes.com/cdn/shop/products/FLSTKINGSLEYREDWLT_1_500x@2x.jpg?v=1664796633",
    description: "Solid wood side table with convenient magazine rack."
  },
  {
    id: 12,
    name: "Somerville 1 Seater Fabric Sofa",
    price: 23900,
    category: "Sofa",
    image: "https://www.nilkamalhomes.com/cdn/shop/products/Somerville1str_front_500x@2x.jpg?v=1750921757",
    description: "Compact and stylish 1 seater fabric sofa."
  },
  {
    id: 13,
    name: "Karla Solid Wood Side Table",
    price: 9500,
    category: "Table",
    image: "https://www.nilkamalhomes.com/cdn/shop/products/KarlaSideTable_500x@2x.jpg?v=1671169948",
    description: "Elegant solid wood side table with minimalist design."
  },
  {
    id: 14,
    name: "Ottoman Bed",
    price: 12490,   // Price corrected (was unrealistically low)
    category: "Bed",
    image: "https://m.media-amazon.com/images/I/91aM9UpBBzL.jpg",
    description: "Practical ottoman bed with storage solution."
  },
  {
    id: 15,
    name: "Raven Wooden 3 Door Wardrobe",
    price: 22900,
    category: "Wardrobe",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/RAVEN-3-DOOR-WARDROBE-LS01_e84d25df-d078-4fb8-9945-7253dbe5a6b2_500x@2x.jpg?v=1754896758",
    description: "Classic wooden 3 door wardrobe with ample storage."
  },
  {
    id: 16,
    name: "Cooper 3 Seater Fabric Sofa",
    price: 34500,
    category: "Sofa",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/Cooper3strLSfrontGrey_500x@2x.jpg?v=1749535084",
    description: "Spacious 3 seater fabric sofa in contemporary style."
  },
  {
    id: 17,
    name: "Orval 1 + 2 + Bench Dining Set",
    price: 19700,
    category: "Dining",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/ORVAL1_2_BENCHDININGKITLS_500x@2x.jpg?v=1732873636",
    description: "Complete dining set with 1+2 chairs and bench."
  },
  {
    id: 18,
    name: "Sleigh Bed",
    price: 50500,
    category: "Bed",
    image: "https://libertyfurn-public-assets.s3.us-east-2.amazonaws.com/products/bedroom/575-br/575-br-qsl_large.jpg",
    description: "Elegant sleigh bed with classic wooden design."
  },
  {
    id: 19,
    name: "Tripod Side Table (Walnut)",
    price: 15500,
    category: "Table",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/TRIPODSIDETABLELS_500x@2x.jpg?v=1741599603",
    description: "Premium walnut finish tripod side table."
  },
  {
    id: 20,
    name: "Prince Dining Chair (Milan Walnut)",
    price: 8900,
    category: "Chair",
    image: "https://www.nilkamalhomes.com/cdn/shop/files/PRINCEDININGCHAIR01_800x_4e7d6df9-a449-4c0e-b0e9-fed146d3341b_500x@2x.jpg?v=1728452880",
    description: "Stylish dining chair in rich Milan walnut finish."
  }
];