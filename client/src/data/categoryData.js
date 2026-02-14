// src/data/categories.js

export const categories = [
  {
    main: "Cars",
    image: "/car1.jpg",
    sub: [
      { name: "Cars", image: "/car1.jpg" }
    ]
  },
  {
    main: "Bikes",
    image: "/bike2.jpg",
    sub: [
      { name: "Motorcycles", image: "/bike3.jpg" },
      { name: "Scooters", image: "/scooty1.jpg" },
      { name: "Bicycles", image: "/bicycle.jpg" }
    ]
  },
  {
    main: "Mobiles",
    image: "/mobile1.jpg",
    sub: [
      { name: "Mobile Phones", image: "/mobile1.jpg" },
      { name: "Accessories", image: "/acc1.jpg" },
      { name: "Tablets", image: "/tab1.jpg" }
    ]
  },
  {
    main: "Furniture",
    image: "/furnture.jpg",
    sub: [
      { name: "Sofa", image: "/sofa1.jpg" },
      { name: "Bed", image: "/bed1.jpg" },
      { name: "Dining Table", image: "/table1.jpg" }
    ]
  },
  {
    main: "Fashion",
    image: "/women1.jpg",
    sub: [
      { name: "Men", image: "/men1.jpg" },
      { name: "Women", image: "/women2.jpg" },
      { name: "Kids", image: "/kids1.jpg" }
    ]
  }
];

export const dynamicFields = {

  Cars: [
    { label: "Brand", name: "brand", type: "text", required: true },
    { label: "Model", name: "model", type: "text", required: true },
    { label: "Year", name: "year", type: "number", required: true },
    {
      label: "Fuel",
      name: "fuel",
      type: "select",
      options: ["Petrol", "Diesel", "CNG", "Electric"],
      required: true
    },
    { label: "KM Driven", name: "kmDriven", type: "number", required: true },
    {
      label: "Transmission",
      name: "transmission",
      type: "select",
      options: ["Automatic", "Manual"],
      required: true
    },
    {
      label: "No. of Owners",
      name: "owners",
      type: "select",
      options: ["1st", "2nd", "3rd", "4th", "4+"],
      required: true
    }
  ],

  Bikes: [
    { label: "Brand", name: "brand", type: "text", required: true },
    { label: "Model", name: "model", type: "text", required: true },
    { label: "Year", name: "year", type: "number", required: true },
    {
      label: "Fuel",
      name: "fuel",
      type: "select",
      options: ["Petrol", "Electric"],
      required: true
    },
    { label: "KM Driven", name: "kmDriven", type: "number", required: true },
    {
      label: "Owner",
      name: "owners",
      type: "select",
      options: ["1st", "2nd", "3rd"],
      required: true
    }
  ],

  Mobiles: [
    { label: "Brand", name: "brand", type: "text", required: true },
    { label: "Model", name: "model", type: "text", required: true },
    {
      label: "Storage",
      name: "storage",
      type: "select",
      options: ["32GB", "64GB", "128GB", "256GB", "512GB"],
      required: true
    },
    {
      label: "RAM",
      name: "ram",
      type: "select",
      options: ["2GB", "3GB", "4GB", "6GB", "8GB", "12GB"],
      required: true
    },
    {
      label: "Condition",
      name: "condition",
      type: "select",
      options: ["Like New", "Good", "Fair", "Used"],
      required: true
    },
    {
      label: "Battery Health (%)",
      name: "batteryHealth",
      type: "number",
      required: false
    }
  ],

  Furniture: [
    { label: "Brand", name: "brand", type: "text", required: true },
    {
      label: "Material",
      name: "material",
      type: "select",
      options: ["Wood", "Steel", "Plastic", "Fabric", "Glass"],
      required: true
    },
    {
      label: "Condition",
      name: "condition",
      type: "select",
      options: ["New", "Like New", "Good", "Used"],
      required: true
    },
    {
      label: "Year Purchased",
      name: "year",
      type: "number",
      required: false
    }
  ],

  Fashion: [
    { label: "Brand", name: "brand", type: "text", required: true },
    {
      label: "Gender",
      name: "gender",
      type: "select",
      options: ["Men", "Women", "Kids"],
      required: true
    },
    {
      label: "Size",
      name: "size",
      type: "select",
      options: ["XS", "S", "M", "L", "XL", "XXL"],
      required: true
    },
    {
      label: "Condition",
      name: "condition",
      type: "select",
      options: ["New", "Like New", "Good", "Used"],
      required: true
    },
    {
      label: "Year Bought",
      name: "year",
      type: "number",
      required: false
    }
  ]

};
