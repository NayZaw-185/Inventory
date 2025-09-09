import Product from "../model/Products.js";
import Order from "../model/Order.js";
const addorder = async (req, res) => {
  try {
    const { productId, quantity, total } = req.body;
    const userId = req.user._id;
    const product = await Product.findById({ _id: productId });
    if (!product) {
      return res.status(404).json({ error: "Product Not Found in Order" });
    }
    if (quantity > product.stock) {
      return res.status(400).json({ error: "Not Enough Stock" });
    } else {
      product.stock -= parseInt(quantity);
      await product.save();
    }
    const orderObj = new Order({
      customer: userId,
      product: productId,
      quantity,
      totalPrice: total,
    });
    await orderObj.save();
    return res
      .status(200)
      .json({ success: true, message: "order added successfully" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Server error adding in Order" });
  }
};
const getOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    let query={};
    if(req.user.role === 'customer')
    {
      query={customer:userId}
    }
    const orders = await Order.find(query)
      .populate({
        path: "product",
        populate: { path: "categoryId", select: "categoryName" },
        select: "name price",
      }).populate("customer", "name email");
      return res.status(200).json({success:true,orders})
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, error: "server error fetching orders" });
  }
};
export { addorder,getOrders};
