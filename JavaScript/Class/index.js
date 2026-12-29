class Products {
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log(`Product: ${this.name}`)
        console.log(`Price: $${this.price} `)
    }
}

const product_1 = new Products("Shirt",19.99)
product_1.displayProduct();