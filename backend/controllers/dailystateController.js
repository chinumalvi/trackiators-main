import Dailystate from '../models/Dailystats.js'

export const getDailystate = async (req,res)=>{
    try {
        const dailystate = await Dailystate.find({})
        res.status(200).send({data:dailystate})
        
    } catch (error) {
        
    }
}

