const express = require('express')

const app = express()

app.use(express.json())

var users = [{

    name : "John" ,
    kidneys : [{
        isHealthy : false 
    }]


}]


app.get('/' , (req,res)=>{
    const johnKidneys = users[0].kidneys
    const TotalnoOfKidneys = users[0].kidneys.length
     let noOfUnhealthyKidneys =0 ;
     for(let i = 0 ; i < johnKidneys.length ; i++){
        if( !johnKidneys[i].isHealthy){
            noOfUnhealthyKidneys = noOfUnhealthyKidneys + 1;
        }
     }
     let noOfHealthyKidneys = TotalnoOfKidneys - noOfUnhealthyKidneys ;

     res.json({
        johnKidneys , TotalnoOfKidneys , noOfHealthyKidneys , noOfUnhealthyKidneys
     })
})

app.post('/addKid' , (req,res)=>{
    const {isHealthy} = req.body
    users[0].kidneys.push({
        isHealthy : isHealthy
    })
    res.json({
        msg : "Kidney Updated"
    })

})

app.put('/UpdateKid' , (req,res)=>{
       
       for(let i = 0 ; i <users[0].kidneys.length; i++){
        if(users[0].kidneys[i].isHealthy == false){
            users[0].kidneys[i].isHealthy = true 
        }
       }

       res.json({
        msg : "All kidneys are Now Healthy"
       })

})

app.delete('/delKid' , (req,res)=>{
    const KidArray = users[0].kidneys

    // Retrun Array
      KidArray.filter(kidney => kidney.isHealthy === false)

      res.json({
        msg : "Bekar Kidney Deleted"
      })
    
     
})



app.listen(3000 , ()=>{
    console.log("Server Connected")
}) 