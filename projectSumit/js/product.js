const products = [
    {
        id:1,
        name:"Laptop",
        price:50000,
        image:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQySv96SoN9KlV0Pp8BcaZfmlnn7B9JGxE_tA8SN_ivXUcHF8hzKqWTYLUAGX-bPYBLZxa5hC4ZMO2YtkrEcXVuB1RAHtKNBknmkviQRjjmq_4H0fmNFFK4h3fbNSrfzNSQXWrK47EAT7U&usqp=CAc"
    },
       {
        id:2,
        name:"Phone",
        price:20000,
        image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRjd3KAJunjkG7BkSzwxVreLertOcEGKVRQCHYvS65ud4Ge1dv1x5Q3bMTqYmkUBdLb_PogAZLwFwRVmRl1GT4qFjLrHjtvjk3Iq-GyNLH0N2-vplxsXYB8V7CZ5rz7wknoPXB1_rs&usqp=CAc"
    },
       {
        id:3,
        name:"Headphones",
        price:3000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQQsXdoIygtdU87zNMvcAkTKm--3uOkl5-aeFw6Oe_Cg&s"
    },
       {
        id:4,
        name:"SmartWatch",
        price:5000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTwXJb9sUUqOOYjrk5nZlZZFY6kYCPnQvB8oZW_LSEXA&s"
    },
       {
        id:5,
        name:"Charger",
        price:500,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA9tVULymzvZdjVltsbk_8n8TAF9KuZBqt3CYVcdHCxA&s"
    },
       {
        id:6,
        name:"Gaming box",
        price:50000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQo-VHHTVK-QdOje7xZ7wuenNuh1B5Xx17o7speR1NCQ&s=10"
    },
       {
        id:7,
        name:"Speaker",
        price:20000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD36cSFPwI899GhfdHtRWusBwnvAUMIA86X6PIcgXThA&s=10"
    },
       {
        id:8,
        name:"Camera",
        price:30000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0SqWeRdpCHHry15Bl9QenhnHbZpRJ5FzR2qNtYtXTw&s=10"
    },
       {
        id:9,
        name:"Monitor",
        price:10000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHkTA3YOEW7bK7sMs91KP9n6VAYSMpGPMmw5s5y8IkQg&s=10"
    },
       {
        id:10,
        name:"Tablet",
        price:22000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyveA-RdX_SfuJDmBpIeQ6UjP9_Yv4GCv8kPQ03fwqBw&s=10"
    },
       {
        id:11,
        name:"Printer",
        price:1000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBn9lt0jsfY5A2_5RvwGB2r_KbAOMb8-gXAdkkAHybfw&s=10"
    },
    {
        id:12,
        name:"Powerbank",
        price:1000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQElLYkdKOSoPs7EYvJzOXs3zI3f8xaJSwiY6CEEN2RpA&s=10"
    },
    {
        id:13,
        name:"Router",
        price:3000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdsJDgC9Gh2E9jD3_YpP2HU4Yg-DGq2gzMkigeSjVqdw&s=10"
    },
    {
        id:14,
        name:"Wearadles",
        price:10000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA5Mw4hZYbl2macRXm8PYy_67q2vR4EUl73E8fTW5hew&s"
    },
    {
        id:15,
        name:"TV",
        price:12000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8x4jXdtpg1wmbmj666idofAaPk2dSWI0t0woCapN0Xw&s=10"
    },
    {
        id:16,
        name:"Watch",
        price:4000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLdmA3kS_-5xysf63qhFE2oG49-1nJGCCWcQq9llxKeg&s=10"
    },
    {
        id:17,
        name:"Mobilecases",
        price:13000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYckV_sn0y8WcAuDbN3is_CfDex2ioYVLPXRw9Wur6CQ&s=10"
    },
    {
        id:18,
        name:"mouse",
        price:18000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNEDWLJ2l-rcmYEYDZr9UsbtgHhrJgzHQkyqsoJxUqaw&s=10"
    },
    {
        id:19,
        name:"Keyboard",
        price:19000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr5Dc_FFbrYb08SN4Uwgy7dAwRSzjdvvJRuDH82h2SaA&s=10"
    },
    {
        id:20,
        name:"CCTV",
        price:50000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4yM9dNsfpgzTEOZ5aXZEr6o8Q8HAF2yGL4XQWcmAnWA&s=10"
    }
];
const productDiv=document.getElementById("products");
let cart=JSON.parse(localStorage.getItem("cart")) || [];
products.map((product)=>{
    productDiv.innerHTML +=`
    <div class="card">

    <img src="${product.image}">
    <h2>${product.name}</h2>
     <p>${product.price}</p>
     <button onClick="addToCart(${product.id})">
     Add To Cart
     </button>
     </div>
    `;
});

function addToCart(id){
    const product=products.find((item)=>item.id===id);
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product Added Successfully");
}
function goToCart(){
    window.location.href="cart.html";
}
function logout(){
    window.location.href="index.html";

}