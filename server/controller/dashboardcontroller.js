import OrderModel from "../model/Order.js";
import Product from "../model/Products.js";

const getData = async (req, res) => {
  try {
    // 1️⃣ Total Products
    const totalProducts = await Product.countDocuments();

    // 2️⃣ Total Stock (convert string to integer)
    const stockResult = await Product.aggregate([
      {
        $project: {
          stockNum: { $toInt: "$stock" } // convert string to integer
        }
      },
      {
        $group: {
          _id: null,
          totalStock: { $sum: "$stockNum" }
        }
      }
    ]);
    const totalStock = stockResult[0]?.totalStock || 0;

    // 3️⃣ Orders Today
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const ordersToday = await OrderModel.countDocuments({
      orderDate: { $gte: startOfDay, $lte: endOfDay }
    });

    // 4️⃣ Revenue
    const revenueResult = await OrderModel.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } }
    ]);
    const revenue = revenueResult[0]?.totalRevenue || 0;

    // 5️⃣ Out of Stock Products
    const outOfStock = await Product.find({ stock: { $in: ["0", 0] } })
      .select("name stock")
      .populate("categoryId","categoryName");

    // 6️⃣ Highest Sale Product
    const highestSaleResult = await OrderModel.aggregate([
      {
        $group: {
          _id: "$product",
          totalQuantity: { $sum: "$quantity" }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 1 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product"
        }
      },
      { $unwind: "$product" },
      {
        $lookup: {
          from: "categories",
          localField: "product.categoryId",
          foreignField: "_id",
          as: "category"
        }
      },
      { $unwind: "$category" },
      {
        $project: {
          name: "$product.name",
          category: "$category.categoryName",
          totalQuantity: 1
        }
      }
    ]);

    const highestSaleProduct = highestSaleResult[0] || null;

    // 7️⃣ Low Stock (<5)
    const lowstock = await Product.aggregate([
  {
    $project: {
      name: 1,
      stockNum: { $toInt: "$stock" },  // convert string to number
      categoryId: 1
    }
  },
  {
    $match: {
      stockNum: { $gt: 0, $lt: 5 }   // numeric comparison
    }
  },
  {
    $lookup: {
      from: "categories",
      localField: "categoryId",
      foreignField: "_id",
      as: "category"
    }
  },
  { $unwind: "$category" },
  {
    $project: {
      name: 1,
      stock: "$stockNum",
      categoryId: "$category"
    }
  }
]);




    // 8️⃣ Return dashboard data
    return res.status(200).json({
      totalProducts,
      totalStock,
      ordersToday,
      revenue,
      outOfStock,
      highestSaleProduct,
      lowstock
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching dashboard summary"
    });
  }
};

export { getData };
