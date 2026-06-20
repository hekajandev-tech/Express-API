const express = require('express');
const app = express();
const port = 3000;

// postman la apidi than send pannram json object ah
app.use(express.json())

//creating a list for users
let users = [
    { id: 1, firstName: "John", lastName: "Doe" },
    { id: 2, firstName: "Bruce", lastName: "Wayen" }
]
app.get("/users", (req, res) => {
    res.json(users);
});

//passing parameters
app.get("/users/:userID", (req, res) => {
    const { userID } = req.params;
    const user = users.find((user) => user.id === parseInt(userID));
    res.json(user);
    console.log(req.params);
})

app.get('/', (req, res) => {
    res.send("Hello world from Express!")
});

app.get('/hello', (req, res) => {
    res.send("How are you?")
})



//search
app.get("/users-search", (req, res) => {
    const { q } = req.query;
    console.log(q, req.query);
});

app.post("/", (req, res) => {
    res.json(
        {
            message: "Post request received!",
            name: "John Doe"
        }
    );
});

//handle users' routes
app.post("/users", (req, res) => {
    const { firstName, lastName } = req.body;
    console.log(`First name is ${firstName}`)
    users.push({ id: users.length + 1, firstName, lastName });
    console.log(req.body);
    res.json({ message: "User Created" });
    console.log(users)
});



// Me 


//creating an array products
let products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 }
]

//get products
app.get("/products", (req, res) => {
    res.send(products)
});

//post products
app.post("/products", (req, res) => {
    products.push({ id: products.length + 1, name, price })
    const { name, price } = req.body;
    console.log(`Product name is ${name}`)
    res.json({ message: "User Created" });
    console.log(users)
});

//get products/productID
app.get("/products/productId", (req, res) => {
    const { productId } = req.params;
    const product = products.find((product) => product.id === parseInt(productId));
    res.json(product);
    console.log(req.params);
});


//search
app.get("/products-search",(req,res)=>{
    const { q } = req.query;
    console.log(q, req.query);
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});