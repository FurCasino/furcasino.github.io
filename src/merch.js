// code that handles putting the merch

(async () => {
    const merchDiv = document.getElementById("merchItems")
    const merchTypeMenu = document.getElementById("merchTypeMenu")

    const merchTypes = []
    let activeMerchTypes = []

    const merchRes = await fetch("./src/merch.json")

    function renderMerches(merchJSON) {
        merchDiv.replaceChildren()
        for(let i = 0; i < merchJSON.length; i++) {
            const product = merchJSON[i]

            let productContainer = document.createElement("div")
            productContainer.classList.add("productContainer")
            
            let productDetails = document.createElement("div")
            productDetails.classList.add("productDetails")

            let productName = document.createElement("h3")
            productName.classList.add("productName")
            productName.textContent = product.name

            let productType = document.createElement("p")
            productType.classList.add("productType")
            productType.textContent = `[${product.type}]`

            let productImage = document.createElement("img")
            productImage.classList.add("productImage")
            productImage.src = product.image

            productDetails.appendChild(productName)
            productDetails.appendChild(productType)
            productContainer.appendChild(productDetails)
            productContainer.appendChild(document.createElement("hr"))
            productContainer.appendChild(productImage)

            merchDiv.appendChild(productContainer)
        }
    }

    function getActiveMerch(products) {
        let productsToReturn = products
        if (activeMerchTypes.length > 0) {
            productsToReturn = products.filter(
                (product) => activeMerchTypes.includes(product.type)
            )
        }

        return productsToReturn
    }

    function updateMerch(products) {
        let productsToRender = getActiveMerch(products)

        renderMerches(productsToRender)
    }

    if ( merchRes.ok ) {
        const merchJSON = await merchRes.json()
        updateMerch(merchJSON.products)

        for(let i = 0; i < merchJSON.products.length; i++) {
            const product = merchJSON.products[i]
            const productType = product.type

            const isNewType = !merchTypes.includes(productType)

            if (isNewType) {
                merchTypes.push(productType)
                let btn = document.createElement("button")
                btn.classList.add("merchTypeButton")
                btn.textContent = productType

                merchTypeMenu.appendChild(btn)

                btn.onclick = function() {
                    if (btn.classList.contains("active")) {
                        btn.classList.remove("active")
                        activeMerchTypes = activeMerchTypes.filter((val) => val != productType)
                    } else {
                        btn.classList.add("active")
                        activeMerchTypes.push(productType)
                    }

                    updateMerch(merchJSON.products)
                }
            }
        }
    } else {
        let errorText = document.createElement('p')
        errorText.textContent = "Merch Data failed to load, please refresh the page!"

        merchDiv.appendChild(errorText)
    }
})()