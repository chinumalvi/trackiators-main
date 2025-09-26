import Activity from "../models/Activity.js"

export const getActivity = async (req,res)=>{
    try {
        const activities = await Activity.find({})
        res.status(200).send({data:activities})
        
    } catch (error) {
        
    }
}

