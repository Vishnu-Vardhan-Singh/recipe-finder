let body = document.querySelector('body')
let navp = document.querySelector('nav>p')
let letter = document.getElementsByClassName('letter')
let letterbox = document.getElementsByClassName('letter-box')
// let letterboxtheme = document.querySelectorAll('.letter-box')
let main = document.querySelector('main')
let clickbtn = document.querySelector('button')
let btn = document.querySelector('.popup-close')
let closebtn = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" version="1.1" class='cancel'><title>Close</title><path d="M0 16q0 3.264 1.28 6.208t3.392 5.12 5.12 3.424 6.208 1.248 6.208-1.248 5.12-3.424 3.392-5.12 1.28-6.208-1.28-6.208-3.392-5.12-5.088-3.392-6.24-1.28q-3.264 0-6.208 1.28t-5.12 3.392-3.392 5.12-1.28 6.208zM4 16q0-3.264 1.6-6.016t4.384-4.352 6.016-1.632 6.016 1.632 4.384 4.352 1.6 6.016-1.6 6.048-4.384 4.352-6.016 1.6-6.016-1.6-4.384-4.352-1.6-6.048zM9.76 20.256q0 0.832 0.576 1.408t1.44 0.608 1.408-0.608l2.816-2.816 2.816 2.816q0.576 0.608 1.408 0.608t1.44-0.608 0.576-1.408-0.576-1.408l-2.848-2.848 2.848-2.816q0.576-0.576 0.576-1.408t-0.576-1.408-1.44-0.608-1.408 0.608l-2.816 2.816-2.816-2.816q-0.576-0.608-1.408-0.608t-1.44 0.608-0.576 1.408 0.576 1.408l2.848 2.816-2.848 2.848q-0.576 0.576-0.576 1.408z" /></svg>`
const theme = document.querySelector('.theme-position')
const themedark = document.querySelector('.theme-dark')
const themelight = document.querySelector('.theme-light')



let letterboxarray = Array.from(letterbox)
console.log(letterboxarray)

let letterarray = Array.from(letter)

window.addEventListener('load', () => {
    letterarray.forEach((val) => {
        (async function spacex() {
            let box = val.innerHTML.toLowerCase();
            let grok1 = await (await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${box}`)).json()
            if (grok1.meals == null) {
                val.nextElementSibling.innerHTML = 0
            }
            else {
                val.nextElementSibling.innerHTML = grok1.meals.length
            }




        })()
    }
    );
    (async function starlink() {
        let grok2 = await (await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`)).json()

        console.log(grok2.meals)
        grok2.meals.forEach((val) => {
            let div = document.createElement('div')
            div.classList.add("main_child")
            main.prepend(div)

            let img = document.createElement('img')
            img.src = val.strMealThumb
            div.append(img)

            let foodname = document.createElement('h3')
            foodname.innerText = val.strMeal
            div.append(foodname)

            let origincountry = document.createElement('h4')
            origincountry.innerText = `Origin Country : ${val.strArea}`
            div.append(origincountry)

            let foodcategory = document.createElement('h4')
            foodcategory.innerHTML = `Category : ${val.strCategory}`
            div.append(foodcategory)

            let popupdiv = document.createElement('div')
            popupdiv.classList.add('popup-close')
            popupdiv.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" version="1.1" class='cancel'>
                    <title>Close</title>
                    <path
                        d="M0 16q0 3.264 1.28 6.208t3.392 5.12 5.12 3.424 6.208 1.248 6.208-1.248 5.12-3.424 3.392-5.12 1.28-6.208-1.28-6.208-3.392-5.12-5.088-3.392-6.24-1.28q-3.264 0-6.208 1.28t-5.12 3.392-3.392 5.12-1.28 6.208zM4 16q0-3.264 1.6-6.016t4.384-4.352 6.016-1.632 6.016 1.632 4.384 4.352 1.6 6.016-1.6 6.048-4.384 4.352-6.016 1.6-6.016-1.6-4.384-4.352-1.6-6.048zM9.76 20.256q0 0.832 0.576 1.408t1.44 0.608 1.408-0.608l2.816-2.816 2.816 2.816q0.576 0.608 1.408 0.608t1.44-0.608 0.576-1.408-0.576-1.408l-2.848-2.848 2.848-2.816q0.576-0.576 0.576-1.408t-0.576-1.408-1.44-0.608-1.408 0.608l-2.816 2.816-2.816-2.816q-0.576-0.608-1.408-0.608t-1.44 0.608-0.576 1.408 0.576 1.408l2.848 2.816-2.848 2.848q-0.576 0.576-0.576 1.408z" />
                </svg>
                <img src=${val.strMealThumb} alt="" width="250px" height="200px">
                <h3>${val.strMeal}</h3>
                <h4>Origin Country : <span>${val.strArea}</span> </h4>
                <h4>Category: <span>${val.strCategory}</span> </h4>
                <div id="ingredients">
                    <h2>Ingredients</h2>
      
                </div>
                <div id="instructions">
                    <h2>Instructions</h2>
                </div>`;
            div.append(popupdiv)

            let svg = document.querySelector("div > svg.cancel")

            let clicklink = document.createElement('h4')
            clicklink.innerText = 'Click here for recipe.'
            div.append(clicklink)
            clicklink.classList.add('link')

            clicklink.addEventListener('click', () => {
                popupdiv.classList.add('popup-open')
            })

            svg.addEventListener('click', () => {
                popupdiv.classList.remove('popup-open')
            })

            let ingreds = document.querySelector('#ingredients')
            let instructs = document.querySelector('#instructions')

            foodcategory.innerHTML = `Category : ${val.strCategory}`
            div.append(foodcategory)

            let tempingredientsname = 1;
            Object.keys(val).forEach((objKey) => {
                if (`strIngredient${tempingredientsname}` == objKey) {
                    if (val[objKey] != null && val[objKey] != '') {
                        console.log(val[objKey])
                        let ingredientsP = document.createElement('p')
                        ingreds.append(ingredientsP)
                        ingredientsP.append(val[objKey] + " : ")
                    }
                    tempingredientsname++
                }

            })

            let ingredientsP = document.querySelectorAll("#ingredients > p")

            let tempingredientsqty = 1;
            Object.keys(val).forEach((objKey) => {
                if (`strMeasure${tempingredientsqty}` == objKey) {
                    if (val[objKey] != null && val[objKey] != '') {
                        console.log(val[objKey])
                        ingredientsP[tempingredientsqty - 1].append(val[objKey])
                    }
                    tempingredientsqty++
                }

            })
            Object.keys(val).forEach((objKey) => {
                if (`strInstructions` == objKey) {
                    let instructsP = document.createElement('p')
                    instructs.append(instructsP)
                    instructsP.innerHTML = val[objKey].replace(/\r\n/g, "<br><br>")

                }
            })



            console.log('--end--')

        })

    }
    )();
})

letterarray.forEach((val, ind) => {
    
    val.addEventListener('click', (e) => {
        e.stopPropagation()
        main.innerHTML = '';
        (async function spacex() {
            let box = val.innerHTML.toLowerCase();
            console.log(box)
            let grok1 = await (await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${box}`)).json()
            console.log(grok1.meals)

            grok1.meals.forEach((val) => {
                let div = document.createElement('div')
                
                main.prepend(div)
                if(body.classList.contains("dark")){
                    div.classList.add("main_child",'main_child-dark')
                }else{
                    div.classList.add("main_child")
                }
                // div.innerHTML = '<h1>Raja ji</h1>'

                let img = document.createElement('img')
                img.src = val.strMealThumb
                div.append(img)

                let foodname = document.createElement('h3')
                foodname.innerText = val.strMeal
                div.append(foodname)

                let origincountry = document.createElement('h4')
                origincountry.innerText = `Origin Country : ${val.strArea}`
                div.append(origincountry)

                let foodcategory = document.createElement('h4')
                foodcategory.innerHTML = `Category : ${val.strCategory}`
                div.append(foodcategory)

                let popupdiv = document.createElement('div')
                popupdiv.classList.add('popup-close')
                popupdiv.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" version="1.1" class='cancel'>
                    <title>Close</title>
                    <path
                        d="M0 16q0 3.264 1.28 6.208t3.392 5.12 5.12 3.424 6.208 1.248 6.208-1.248 5.12-3.424 3.392-5.12 1.28-6.208-1.28-6.208-3.392-5.12-5.088-3.392-6.24-1.28q-3.264 0-6.208 1.28t-5.12 3.392-3.392 5.12-1.28 6.208zM4 16q0-3.264 1.6-6.016t4.384-4.352 6.016-1.632 6.016 1.632 4.384 4.352 1.6 6.016-1.6 6.048-4.384 4.352-6.016 1.6-6.016-1.6-4.384-4.352-1.6-6.048zM9.76 20.256q0 0.832 0.576 1.408t1.44 0.608 1.408-0.608l2.816-2.816 2.816 2.816q0.576 0.608 1.408 0.608t1.44-0.608 0.576-1.408-0.576-1.408l-2.848-2.848 2.848-2.816q0.576-0.576 0.576-1.408t-0.576-1.408-1.44-0.608-1.408 0.608l-2.816 2.816-2.816-2.816q-0.576-0.608-1.408-0.608t-1.44 0.608-0.576 1.408 0.576 1.408l2.848 2.816-2.848 2.848q-0.576 0.576-0.576 1.408z" />
                </svg>
                <img src=${val.strMealThumb} alt="" width="250px" height="200px">
                <h3>${val.strMeal}</h3>
                <h4>Origin Country : <span>${val.strArea}</span> </h4>
                <h4>Category: <span>${val.strCategory}</span> </h4>
                <div id="ingredients">
                    <h2>Ingredients</h2>
      
                </div>
                <div id="instructions">
                    <h2>Instructions</h2>
                </div>`;
                div.append(popupdiv)

                let svg = document.querySelector("div > svg.cancel")

                let clicklink = document.createElement('h4')
                clicklink.innerText = 'Click here for recipe.'
                div.append(clicklink)

                if(body.classList.contains("dark")){
                    clicklink.classList.add('link','link-dark')
                }else{
                    clicklink.classList.add('link')
                }
                

                clicklink.addEventListener('click', () => {
                    popupdiv.classList.add('popup-open')
                })

                svg.addEventListener('click', () => {
                    popupdiv.classList.remove('popup-open')
                })

                let ingreds = document.querySelector('#ingredients')
                let instructs = document.querySelector('#instructions')

                foodcategory.innerHTML = `Category : ${val.strCategory}`
                div.append(foodcategory)

                let tempingredientsname = 1;
                Object.keys(val).forEach((objKey) => {
                    if (`strIngredient${tempingredientsname}` == objKey) {
                        if (val[objKey] != null && val[objKey] != '') {
                            console.log(val[objKey])
                            let ingredientsP = document.createElement('p')
                            ingreds.append(ingredientsP)
                            ingredientsP.append(val[objKey] + " : ")
                        }
                        tempingredientsname++
                    }

                })

                let ingredientsP = document.querySelectorAll("#ingredients > p")

                let tempingredientsqty = 1;
                Object.keys(val).forEach((objKey) => {
                    if (`strMeasure${tempingredientsqty}` == objKey) {
                        if (val[objKey] != null && val[objKey] != '') {
                            console.log(val[objKey])
                            ingredientsP[tempingredientsqty - 1].append(val[objKey])
                        }
                        tempingredientsqty++
                    }

                })
                Object.keys(val).forEach((objKey) => {
                    if (`strInstructions` == objKey) {
                        let instructsP = document.createElement('p')
                        instructs.append(instructsP)
                        instructsP.innerHTML = val[objKey].replace(/\r\n/g, "<br>")

                    }
                })



                console.log('--end--')

            })


        })()
    })
    letterboxarray[ind].addEventListener('click', () => {
        console.log("outer")
        letterboxarray[ind].firstElementChild.click()
    }   )
})

theme.addEventListener('click',()=>{
    body.classList.toggle('dark')
    letterboxarray.forEach((val)=>{
        val.classList.toggle('letter-box-dark')
    })
    document.querySelectorAll('.main_child').forEach((val)=>{
        val.classList.toggle('main_child-dark')
    })
    document.querySelectorAll('.link').forEach((val)=>{
        val.classList.toggle('link-dark')
    })   


    themelight.classList.toggle('theme-light-active')
    themedark.classList.toggle('theme-dark-active')
})


