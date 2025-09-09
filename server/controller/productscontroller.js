import supplier from "../model/Supplier.js";
import Category from "../model/Category.js";
import Products from "../model/Products.js";
const getProducts = async (req, res) => {
    try {
        const product = await Products.find().populate('categoryId').populate('supplierId');
        const suppliers = await supplier.find();
        const categories = await Category.find();
        return res.status(200).json({ success: true, product, suppliers, categories });
    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }  
    
};
const addProducts = async (req, res) => {
  try {
    const {name,description,price,stock,categoryId,supplierId } = req.body;
    const existingSupplier = await supplier.findOne({ name });
    if (existingSupplier) {
      return res.status(400).json({ success: false, message: "Supplier already exists" });
    }

    const newProduct = new Products({
      name,
      description,
      price,
      stock,
      categoryId,
      supplierId,
    });

    await newProduct.save();

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const { name,description,stock,price,categoryId,supplierId } = req.body;

    const existingProduct = await Products.findById(id);
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const updateProduct = await Products.findByIdAndUpdate(
      id,
      { name,description,stock,price,categoryId,supplierId  },
      { new: true }
    );

    res.json({ success: true, message: "Product updated",product: updateProduct });
  } catch (error) {
    console.error("Error updating Product:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
};
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const existingProduct = await Products.findByIdAndDelete(id);
    if (!existingProduct) {
        return res.status(404).json({ success: false, message: "Product not found" });
  }
  await Products.findByIdAndDelete(id);
  return res.status(200).json({ success: true, message: "Product deleted successfully" });

}
catch(error)
{
  console.error("Error deleting category:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
}
export {getProducts,addProducts,updateProducts,deleteProduct}