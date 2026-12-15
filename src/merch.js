// code that handles putting the merch

(async () => {
    const merchDiv = document.getElementById("merchItems")
    const merchRes = await fetch("./src/merch.json")

    if ( merchRes.ok ) {
        const merchJSON = await merchRes.json()
        for(let i = 0; i < merchJSON.products.length; i++) {
            const product = merchJSON.products[i]

            let productContainer = document.createElement("div")
            productContainer.classList.add("productContainer")
            
            let productName = document.createElement("h3")
            productName.classList.add("productName")
            productName.textContent = product.name

            let productImage = document.createElement("img")
            productImage.classList.add("productImage")
            productImage.src = product.image

            productContainer.appendChild(productName)
            productContainer.appendChild(document.createElement("hr"))
            productContainer.appendChild(productImage)

            merchDiv.appendChild(productContainer)
        }
    } else {
        let errorText = document.createElement('p')
        errorText.textContent = "Merch Data failed to load, please refresh the page!"

        merchDiv.appendChild(errorText)
    }
})()