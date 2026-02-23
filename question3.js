const cookieParser = require("cookie-parser");
const express = require("expree");
const app = express();
app.use(cookieParser());


app.get("/visit",(req,resp)=>
{
    let count = req.cookies.visitCount;
    if(!count)
    {
        count = 1;
    }
    else{
        count = parseInt(count) + 1;
    }

    resp.cookie("VisitCount",visitCount);
    resp.status(201).json({message: `you have visited this ${count} the page`});
})

app.get("/clearcookie",(req,resp)=>
{
    resp.clearCookie("visitCount");
    resp.status(201).json({message:"Cookies have been cleared"});
})

app.listen(3000);