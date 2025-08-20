let products = [
            {
                title: "Laptop",
                description: "High performance laptop for gaming",
                price: 1500,
                applyDiscount: function(percent) {
                    this.price -= (this.price * percent / 100);
                }
            },
            {
                title: "Phone",
                description: "Smartphone with great camera",
                price: 800,
                applyDiscount: function(percent) {
                    this.price -= (this.price * percent / 100);
                }
            },
            {
                title: "Headphones",
                description: "Noise-cancelling wireless headphones",
                price: 200,
                applyDiscount: function(percent) {
                    this.price -= (this.price * percent / 100);
                }
            }
        ];

        let searchTerm = prompt("Enter search term:").toLowerCase();

        let filteredProducts = products.filter(product =>
            product.title.includes(searchTerm) ||
            product.description.includes(searchTerm)
        );
        
        if (filteredProducts.length > 0) {
            filteredProducts.forEach(p => {
                p.applyDiscount(10)
                document.write(`<h2>${p.title}</h2>`);
                document.write(`<p>${p.description}</p>`);
                document.write(`<p>Price: $${p.price}</p>`);
                document.write("<hr>");
            });
        } else {
            document.write("<p>No products found.</p>");
        }

