let products = [
            {
                title: "Laptop",
                description: "High performance laptop for gaming ",
                image: "https://imgs.search.brave.com/jTSlmQBPea9sJXcEnAhP9i21yJiaFmbQz0qSxKOEX1E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/dGhld2lyZWN1dHRl/ci5jb20vd3AtY29u/dGVudC9tZWRpYS8y/MDI0LzExL0JFU1Qt/TEFQVE9QUy1QSE9U/Ty1WSURFTy1FRElU/SU5HLTIwNDhweC02/LmpwZw"
            },
            {
                title: "Phone",
                description: "Smartphone with great camera",
                image: "https://imgs.search.brave.com/zxRtOy35rV0VmBn1CW4bQywDFTGNJfizXF1LLM58mDI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9idXku/Z2F6ZWxsZS5jb20v/Y2RuL3Nob3AvZmls/ZXMvaVBob25lXzE1/X1Byb19NYXhfLV9C/bGFja18tX1RpdGFu/aXVtXy1fRmxhdF8z/OThhODM1Mi02NGIw/LTQ3ZTEtYjVhZS0x/Y2U4MTUyMmJkN2Eu/anBnP3Y9MTc1NDYw/MzY4MSZ3aWR0aD01/MzM"
            },
            {
                title: "Headphones",
                description: "Noise-cancelling wireless headphones",
                image: "https://imgs.search.brave.com/ymsUZe-usQkpnK10vwzol-mqvBsF0S_Zc4DpTH0jyyA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2NzgwOTk5/NDA5NjctNzNmZTMw/NjgwOTQ5P2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZpeGxpYj1yYi00/LjEuMCZpeGlkPU0z/d3hNakEzZkRCOE1I/eHpaV0Z5WTJoOE5Y/eDhhR1ZoWkhCb2Iy/NWxjM3hsYm53d2ZI/d3dmSHg4TUE9PQ"    
            },

             {
                title: "Playstation",
                description: "This is playstation 5",
                image: "https://imgs.search.brave.com/Dd4E_7tXcGvhPcdfAlLYJKRcD2-dQVphocYSJOXor8g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/MzE5UWktODBqU0wu/anBn"
            },
            {
                title: "Mouse",
                description: "This is a mouse",
                image: "https://imgs.search.brave.com/aRCmf5AqvmtbXCoK7j5dOpBtrcb_25-yCQ95JqX0HBc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmRl/bGwuY29tL2lzL2lt/YWdlL0RlbGxDb250/ZW50L2NvbnRlbnQv/ZGFtL3NzMi9wcm9k/dWN0LWltYWdlcy9k/ZWxsLWNsaWVudC1w/cm9kdWN0cy9wZXJp/cGhlcmFscy9tb3Vz/ZS9hdy1wcm8td2ly/ZWxlc3MtbW91c2Uv/bWVkaWEtZ2FsbGVy/aWVzL2Rzb20vYWNj/ZXNzb3JpZXMtYXct/YXdtb3VzZS1wcm8t/YmstZ2FsbGVyeS0y/LnBzZD9xbHQ9OTAs/MCZvcF91c209MS43/NSwwLjMsMiwwJnJl/c01vZGU9c2hhcnAm/cHNjYW49YXV0byZm/bXQ9cG5nLWFscGhh/JmhlaT01MDA"
            },
            {
                title: "Speaker",
                description: "This is a JBL speaker",
                image: "https://imgs.search.brave.com/vlm6MN27aNi7LmLoGcoY4sbi30oqPQ9HSsF-VIF8OsI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/amJsLmNvbS5waC9k/dy9pbWFnZS92Mi9B/QVVKX1BSRC9vbi9k/ZW1hbmR3YXJlLnN0/YXRpYy8tL1NpdGVz/LW1hc3RlckNhdGFs/b2dfSGFybWFuL2Rl/ZmF1bHQvZHcyOGYx/NGFmOS9KQkxfUGFy/dHlfQm94XzMwMF9I/RVJPLmpwZz9zdz0y/NzAmc2g9MzMwJnNt/PWZpdCZzZnJtPXBu/Zw"
                }
            
        ];


let app = document.getElementById("products");

   let searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "Search products";

    let searchBtn = document.createElement("button");
    searchBtn.textContent = "Search";

    app.appendChild(searchInput);
    app.appendChild(searchBtn);

    let container = document.createElement("div");
    container.className = "products-container";

    app.appendChild(container);

    function displayProducts(list) {
      container.innerHTML = ""; 
      list.forEach(p => {
        let card = document.createElement("div");
        card.className = "each-card";


        let title = document.createElement("h3");
        title.textContent = p.title;

        let desc = document.createElement("p");
        desc.textContent = p.description;

        let img = document.createElement("img");
        img.className = "card-img";
        img.src = p.image;
        

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(desc);

        container.appendChild(card);
      });
    }

    function filterProducts() {
      let value = searchInput.value.toLowerCase();
      let filtered = products.filter(p =>
        p.title.toLowerCase().includes(value) ||
        p.description.toLowerCase().includes(value)
      );
      displayProducts(filtered);
    }

    searchBtn.addEventListener("click", filterProducts);

    displayProducts(products);