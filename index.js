import express from 'express'
import mongoose, {model,Schema} from 'mongoose'
import "dotenv/config";
import dns from 'node:dns'
dns.setServers(['8.8.8.8', '8.8.4.4'])
const app = express()
const port = 3000
app.use(express.json())

      //  mongodb connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("Connection Error:",error);
});

        // ProductsScheme
const ProductsScheme = new mongoose.Schema(
{name : String,
price : Number,
quantity : Number,
category :  String,
supplierId : Number}
) 
       // SuppliersScheme      
const suppliersScheme = new mongoose.Schema(
{name : String,
address : String,
email :  String,
phone : Number}
)
          // products model
const Productsmodel = new mongoose.model("product",ProductsScheme)
         // suppliers model 
const Suppliersmodel = new mongoose.model("supplier",suppliersScheme)

        //  products   route and logic 
app.post('/newproducts', async (req, res) => {
  const data = await Productsmodel.create( req.body)
  res.json(data)
})
app.get('/allproducts', async (req, res) => {
  const data = await Productsmodel.find( req.body)
  res.json(data)
})
app.get('/allproducts/:id', async (req, res) => {
    let id = req.params.id 
  const data = await Productsmodel.findById(id)
  res.json(data)
})
app.put('/productupdate/:id', async (req, res) => {
  const data = await Productsmodel.findByIdAndUpdate(
  req.params.id,
  req.body
  )
  res.json(data)
})
app.delete('/productdelete/:id', async (req, res) => {
  const data = await Productsmodel.findByIdAndDelete(
  req.params.id )
  res.json(data)
})


    // Suppliers  route and logic 
app.post('/newSupplier', async (req, res) => {
  const data = await Suppliersmodel.create( req.body)
  res.json(data)
})
app.get('/allSuppliers', async (req, res) => {
  const data = await Suppliersmodel.find( req.body)
  res.json(data)
})
app.get('/allSupplier/:id', async (req, res) => {
    let id = req.params.id 
  const data = await Suppliersmodel.findById(id)
  res.json(data)
})
app.put('/Supplierupdate/:id', async (req, res) => {
  const data = await Suppliersmodel.findByIdAndUpdate(
  req.params.id,
  req.body
  )
  res.json(data)
})
app.delete('/Supplierdelete/:id', async (req, res) => {
  const data = await Suppliersmodel.findByIdAndDelete(
  req.params.id )
  res.json(data)
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})





