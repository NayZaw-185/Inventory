import Category from "../model/Category.js";
import ProductModel from '../model/Products.js'
const addcategory = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;

    if (!categoryName) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }

    const existingCategory = await Category.findOne({ categoryName });
    if (existingCategory) {
      return res.status(400).json({ success: false, message: "Category already exists" });
    }

    const newCategory = new Category({
      categoryName,
      categoryDescription,
    });

    await newCategory.save();

    return res.status(201).json({
      success: true,
      message: "Category added successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Error adding category:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getCategories =async (req, res) => {
    try {
        const categories = await Category.find(); 
        return res.status(200).json({success:true, categories});          
    }
     catch (error) {
        console.error("Error fetching categories:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }  
    
};
const updateCategories = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, categoryDescription } = req.body;

    const existingCategory = await Category.findById(id);
    if (!existingCategory) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    const updateCategory = await Category.findByIdAndUpdate(
      id,
      { categoryName, categoryDescription },
      { new: true }
    );

    res.json({ success: true, message: "Category updated", category: updateCategory });
  } catch (error) {
    console.error("Error updating category:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
};
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const productCount=await ProductModel.countDocuments({categoryId:id})
    if(productCount > 0 )
    {
      return res.status(404).json({success:false,message:"Can't delete category associated with Products"})
    }
    const existingCategory = await Category.findByIdAndDelete(id);
    if (!existingCategory) {
        return res.status(404).json({ success: false, message: "Category not found" });
  }
  await Category.findByIdAndDelete(id);
  return res.status(200).json({ success: true, message: "Category deleted successfully" });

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

export { addcategory, getCategories, updateCategories, deleteCategory }
