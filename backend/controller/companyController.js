 const Company = require('../models/Company');

 exports.addCompany = async (req,res)=>{
    const company = await Company.create(req.body);
    try {
       res.status(201).json({
        data:{
            company
        }
       })
    } catch (error) {
        res.status(400).json({message:error})
    }
}
exports.getCompanies= async (req,res)=>{
    const companies = await Company.find();
     try {
        res.status(200).json({
            data:{
                companies
            }
        })
     } catch (error) {
         res.status(400).json({message:error})
     }
}
exports.getCompany= async (req,res)=>{
    const company = await Company.findById(req.params.id);
     try {
        res.status(200).json({
            data:{
                company
            }
        })
     } catch (error) {
         res.status(400).json({message:error})
     }
}
exports.deleteCompany = async (req,res)=>{
    const company = await Company.findByIdAndDelete(req.params.id);
     try {
        res.status(200).json({
            data:{
                company
            }
        })
     } catch (error) {
         res.status(400).json({message:error})
     }
}