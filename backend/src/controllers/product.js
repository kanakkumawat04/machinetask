import Product from '../models/product.js'
import product from '../models/product.js'
const createproduct=async(req,res)=>{
    const{name, price, category, inStock}=req.body
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;
    if(!name || !price || !category || !inStock || !image)
    {
        return res.status(401).json({
            message:"all fields required"
        })
    } 
    const product=await Product.create({
        name, price, category, inStock, 
        image ,admin: req.admin._id 

    })
    res.status(201).json({
        message:"product created successfully",
        product
    })

}
const getproduct=async(req,res)=>{
    try{
    const product=await Product.find()
    res.status(201).json({
        message:"all products",
        product
    })

    }
    catch(error)
    {
     res.status(500).json({
        message:error.message
     })
    }

}
const getbyid=async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({
        message:"geting by id",
        product
    })

    }
    catch(error)
    {
     res.status(500).json({
        message:error.message
     })
    }
}

const updating = async (req, res) => {
    try{
  const product = await Product.findByIdAndUpdate(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const name = req.body?.name;
  const price = req.body?.price ? Number(req.body.price) : undefined;
  const category = req.body?.category;
  const inStock = req.body?.inStock !== undefined 
    ? req.body.inStock.toString().toLowerCase() === 'true' 
    : undefined;
  const image = req.file ? `/uploads/${req.file.filename}` : undefined;

  if (name) product.name = name;
  if (price !== undefined) product.price = price;
  if (category) product.category = category;
  if (inStock !== undefined) product.inStock = inStock;
  if (image) product.image = image;
   const updatedProduct = await product.save();
  res.status(200).json({ message: 'Product updated', product: updatedProduct });

    }
    catch(error)
    {

    }
};
const deleting=async(req,res)=>{
    try{
        const { id } = req.params;
    const deleted = await Product.findOneAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found or you don't have permission"
      });
    }
    res.status(200).json({
      message: "Product deleted successfully"
    });
     
    }
    catch(error)
    {
      res.status(500).json({
        message:error.message
      })  
    }
}

export {
    createproduct,
    getproduct,
    getbyid,
    updating,
    deleting
}