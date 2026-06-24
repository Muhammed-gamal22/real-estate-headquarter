const Company = require('../../models/Companies/Company');
const catchAsync = require('../../utils/catchAsync');
 exports.addCompany = catchAsync(async (req,res)=>{
    const company = await Company.create(req.body);
       res.status(201).json({
        data:{
            company
        }
       } )})
exports.getLatestCompany = async (req,res,next)=>{
  req.query.limit="1"
  next()
}
exports.getCompanies= async (req,res)=>{
    const queryObj = {...req.query};
    let totalPages=0;
    const excludeFields = ["page","limit"];
    excludeFields.forEach((el) => delete queryObj[el]);
    const page =req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 100;
    const skip = (page - 1 ) * limit;
    if (queryObj.name) {
      queryObj.name = {
        $regex: queryObj.name,
        $options: "i",
      };
    }
     let companies = await Company.find(queryObj).sort({created_at: -1}).skip(skip).limit(limit).select("-__v")
     
    
     if(req.query.page){
        const allCompanies = await Company.countDocuments(queryObj);
        totalPages = Math.ceil(allCompanies / limit);
        if(skip>=allCompanies){
            return res.status(404).json({message:"No companies found"})
        }
     }

     try {
        res.status(200).json({
            data:{
                companies,
                totalPages,
            }
        })
     } catch (error) {
         res.status(400).json({message:error.message})
     }
}

exports.getCompanyPackages = (req,res)=>{
    
  try{
    const packages = [
        {
          id: 1,
          label: "أساسى",
          value:"1"
        },
        {
          id: 2,
          label: "إحترافى",
          value: "2"
        },
        {
          id: 2,
          label: "مؤسسى",
          value: "3"
        }
        
      ];
    res.status(200).json({
       data:{
        packages
       }
    })
  }catch(error){
    res.status(400).json({
        status:"failed",
        message:error
    })
  }
}
exports.getCompanyStatus = (req,res)=>{
    const CompanyStatus=[
        {
            id:1,
            label:"نشط",
            value:"1",
        },
        {
            id:2,
            label:"تجريبى",
            value:"2",
        },
        {
            id:3,
            label:"منتهى",
            value:"3",
        }
    ]
    res.status(200).json({
        data:{
          status:CompanyStatus
        }
    })
  try{
   
  }catch(error){
    res.status(400).json({
        status:"failed",
        message:error,
    })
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
exports.updateCompany =  catchAsync(async (req,res)=>{
    const company = await Company.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true
    })
    res.status(200).json({
        data:{
            company
        }
    })
})
exports.updateCompanyStatus = catchAsync(async (req,res)=>{
    const company = await Company.findByIdAndUpdate(req.params.id,{
        status: req.body.status
    },{
        new:true,
        runValidators:true
    })
    res.status(200).json({
        data:{
            company
        }
    })
})


