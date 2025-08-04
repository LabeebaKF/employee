const express=require('express')
const app=express()
const port=3500;
const methodOverride=require('method-override')
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.set('view engine','ejs')

const path = require('path');


// const path=require('path');
app.set('views',path.join(__dirname,'views'))
// app.use(express.static('public'))
app.use(express.static(path.join(__dirname, 'public')));
const navbar=[{link:'/basic',name:'Home'},
    {link:'basic/form',name:'Add Employee'}
]
const basicRoutes=require('./routes/userRoute')(navbar);
app.use('/basic',basicRoutes)

app.listen(port,()=>{
    console.log(`App is listening at port ${port}`)
})