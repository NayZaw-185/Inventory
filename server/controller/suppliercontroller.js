import Supplier from '../model/Supplier.js';

const addSupplier = async (req, res) => {
  try {
    const {name,email,number,address } = req.body;
    const existingSupplier = await Supplier.findOne({ name });
    if (existingSupplier) {
      return res.status(400).json({ success: false, message: "Supplier already exists" });
    }

    const newSupplier = new Supplier({
      name,
      email,
      number,
      address,
    });

    await newSupplier.save();

    return res.status(201).json({
      success: true,
      message: "Supplier added successfully",
      supplier: newSupplier,
    });
  } catch (error) {
    console.error("Error adding supplier:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
const getSuppliers =async (req, res) => {
    try {
        const suppliers = await Supplier.find(); 
        return res.status(200).json({success:true, suppliers});          
    }
     catch (error) {
        console.error("Error fetching suppliers:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }  
    
};
const updateSuppliers = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email,number,address } = req.body;

    const existingSupplier = await Supplier.findById(id);
    if (!existingSupplier) {
      return res.status(404).json({ success: false, message: "Supplier not found" });
    }

    const updateSupplier = await Supplier.findByIdAndUpdate(
      id,
      { name, email, number, address },
      { new: true }
    );

    res.json({ success: true, message: "Supplier updated",supplier: updateSupplier });
  } catch (error) {
    console.error("Error updating Supplier:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    })
  }
};
const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;
    const existingSupplier = await Supplier.findByIdAndDelete(id);
    if (!existingSupplier) {
        return res.status(404).json({ success: false, message: "Supplier not found" });
  }
  await Supplier.findByIdAndDelete(id);
  return res.status(200).json({ success: true, message: "Supplier deleted successfully" });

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

export { addSupplier,getSuppliers,updateSuppliers,deleteSupplier}
