const express=require('express')
const router=express.Router()
const methodOverride=require('method-override')
router.use(methodOverride('_method'));
router.use(express.json());
router.use(express.urlencoded({extended:true}));
var data=[
    {
        "employeeName":"Labeeba",
        "employeeDesignation":"Software Engineer",
        "employeeLocation":"Malappuram",
        "employeeSalary":50000
    },
    {
        "employeeName":"Varsha",
        "employeeDesignation":"DevOps Engineer",
        "employeeLocation":"Thrissur",
        "employeeSalary":50000
    },
    {
        "employeeName":"Akshaya",
        "employeeDesignation":"Fullstack Developer",
        "employeeLocation":"Thrissur",
        "employeeSalary":45000
    },
    {
        "employeeName":"Aleena",
        "employeeDesignation":"Front-end Developer",
        "employeeLocation":"Thrissur",
        "employeeSalary":45000
    }
]
function employeeRoutes(nav){
router.get('/',(req,res)=>{
    res.render('home',{
        title:'Details',
        data,
        nav
    })
})
router.get('/form',(req,res)=>{
    res.render('employee',{
        title:'form',
        nav
    })
})

router.post('/add',(req,res)=>{
    data.push(req.body);
    res.redirect('/basic');
})

router.get('/:id/edit', (req, res) => {
    const i = +req.params.id;
    if (data[i]) {
        res.render('employeeEdit', { employee: data[i], index: i });
    } else {
        res.redirect('/basic');
    }
});

router.put('/:id', (req, res) => {
    const i = +req.params.id;
    if (data[i]) data[i] = req.body;
    res.redirect('/basic');
});

router.delete('/:id', (req, res) => {
    const i = +req.params.id;
    if (data[i]) data.splice(i, 1);
    res.redirect('/basic');
});
return router
}

module.exports=employeeRoutes
