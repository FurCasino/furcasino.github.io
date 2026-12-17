// code that handles putting the merch

(async () => {
    const merchDiv = document.getElementById("merchItems")
    const merchTypeMenu = document.getElementById("merchTypeMenu")

    const searchBar = document.getElementById("searchBar")
    const searchButton = document.getElementById("searchButton")
    
    const merchTypes = []

    let activeMerchTypes = []
    let search = ""

    const merchRes = await fetch("./src/merch.json")

    function renderMerches(merchJSON) {
        merchDiv.replaceChildren()
        merchDiv.classList.remove("noneFound")

        if (merchJSON.length <= 0) {
            let textElem = document.createElement("p")
            textElem.classList.add("translucent", "noneFoundText")
            textElem.textContent = "No Merch Found!"

            merchDiv.classList.add("noneFound")
            merchDiv.appendChild(textElem)
        }

        for (let i = 0; i < merchJSON.length; i++) {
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

            if (product.peopleThatHasIt != undefined) {
                let singular = product.peopleThatHasIt == 1

                let peopleCounter = document.createElement("p")
                peopleCounter.classList.add("productOwners")
                peopleCounter.textContent = `${product.peopleThatHasIt} ${singular ? "person" : "people" } has this`

                productContainer.appendChild(peopleCounter)
            }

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
            .filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase())
                || product.tags.find((tag) => 
                    search.toLowerCase().includes(tag.toLowerCase())
                )
            )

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

                    search = searchBar.value
                    updateMerch(merchJSON.products)
                }
            }
        }

        searchButton.onclick = () => {
            search = searchBar.value
            updateMerch(merchJSON.products)
        }
    } else {
        let errorText = document.createElement('p')
        errorText.textContent = "Merch Data failed to load, please refresh the page!"
        errorText.classList.add("translucent", "noneFoundText")

        merchDiv.classList.add("noneFound")
        merchDiv.appendChild(errorText)
    }
})()