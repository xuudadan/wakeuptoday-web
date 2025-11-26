export const products = [
  {
    id: 1,
    name: "经典白衬衫",
    price: 299,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
    category: "衬衫",
    description: "经典百搭白衬衫，采用优质棉质面料，舒适透气，适合各种场合穿着。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["白色", "浅蓝", "粉色"]
  },
  {
    id: 2,
    name: "休闲牛仔裤",
    price: 399,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    category: "裤子",
    description: "经典直筒牛仔裤，修身版型，弹性面料，穿着舒适，百搭单品。",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["深蓝", "浅蓝", "黑色"]
  },
  {
    id: 3,
    name: "时尚连衣裙",
    price: 599,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
    category: "连衣裙",
    description: "优雅时尚连衣裙，A字版型，显瘦显高，适合各种正式和休闲场合。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["黑色", "红色", "蓝色", "白色"]
  },
  {
    id: 4,
    name: "运动休闲T恤",
    price: 199,
    originalPrice: 299,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "T恤",
    description: "舒适运动T恤，纯棉材质，透气吸汗，适合日常运动和休闲穿着。",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["白色", "黑色", "灰色", "蓝色"]
  },
  {
    id: 5,
    name: "羊毛呢大衣",
    price: 1299,
    originalPrice: 1699,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500",
    category: "外套",
    description: "经典羊毛呢大衣，保暖舒适，版型修身，适合秋冬季节穿着。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["卡其色", "黑色", "灰色"]
  },
  {
    id: 6,
    name: "高腰阔腿裤",
    price: 349,
    originalPrice: 449,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500",
    category: "裤子",
    description: "时尚高腰阔腿裤，显瘦显高，舒适面料，适合各种场合搭配。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["黑色", "白色", "卡其色"]
  },
  {
    id: 7,
    name: "针织开衫",
    price: 279,
    originalPrice: 379,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500",
    category: "外套",
    description: "柔软针织开衫，温暖舒适，适合春秋季节，百搭单品。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["米色", "灰色", "粉色", "蓝色"]
  },
  {
    id: 8,
    name: "短款皮夹克",
    price: 899,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    category: "外套",
    description: "时尚短款皮夹克，真皮材质，经典设计，帅气有型。",
    sizes: ["S", "M", "L", "XL"],
    colors: ["黑色", "棕色"]
  }
]

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}

