const menuitems = [
    {
        id:1,
        title:"Pizza",
        Description:"a classic italian pizza with additional pinnaple and pepperoni",
        price:"$6",
        img:"https://gaofarmshop.com/wp-content/uploads/2023/11/Super-Hot-Ghost-Pepper-Vegetable-Pizza-1024x778.webp",
        imgalt:"pizza",
        reviews : [
            {
                author:"John",
                rating: 4,
                testimony: "delicious, it has to be approved by italians"
            },
             {
                author:"Jane",
                rating: 2,
                testimony: "i think they add too much spices"
            }

        ]
    },
    {
        id:2,
        title:"Fish And Chips",
      
        Description:"A classic british food, consisted of fish coated with breadcrums and fench fries",
        price:"$3",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTePOhj7vxVGbCmjO8rwMV_P7VbUSFa4Y0c8A&s",
        imgalt:"friedrice",
        reviews : [
             {
                author:"Diana",
                rating: 3,
                testimony: "not bad tho, i only like the fries"
            },
             {
                author:"Mark",
                rating: 5,
                testimony: "delicious"
            }

        ]
    },
    {
        id:3,
        title:"Fried rice",
        Description:"rice smeared with soy sauce and spices ",
        price:"$8",
        img:"https://www.chilipeppermadness.com/wp-content/uploads/2020/11/Nasi-Goreng-Indonesian-Fried-Rice-SQ-480x270.jpg",
        imgalt:"fishandchip",
        reviews : [
           
             {
                author:"Bill",
                rating: 5,
                testimony: "authentic indonesian taste"
            },
             {
                author:"Rick",
                rating: 3,
                testimony: "never gonna  give u up"
            }

        ]
    }
];
const menucontainer = document.getElementById("menu-container");
const popupoverlay = document.getElementById("popup-overlay");
const popupimg = document.getElementById("popup-image");
const popuptitle = document.getElementById("popup-title");
const popupdesc = document.getElementById("popup-description");
const popupprice = document.getElementById("popup-price");
const popupreview = document.getElementById("reviews-list");
const popupclose = document.getElementById("popup-close");
function closepopup(){
    popupoverlay.style.display = "none";
    document.body.style.overflow = "";    

}
function buildmenu(){
    menuitems.forEach(item=>{
        const card = document.createElement("article");
        card.className = "menuitem"
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", `viewdetailsfor ${item.title}`);
        card.innerHTML = `
        <img class="menu-image" src=${item.img} alt=${item.imgalt}>
        <div class="menu-content">
            <h3 class="menutitle">
                ${item.title}
            </h3>
            <p class="menudescription">
                ${item.Description}
            </p>
        </div>

        `;
        card.addEventListener("click", () => openpopup(item))
        menucontainer.append(card);
    });
    


}
function openpopup(item){
    popupimg.src = item.img;
    popupimg.alt = item.imgalt;
    popuptitle.textContent = item.title;
    popupdesc.textContent = item.Description;
    popupprice.textContent = item.price;
    popupreview.innerHTML = '';
    if(item.review&&item.reviews.length>0){
        item.reviews.forEach(review => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span class="reviewaurthor">
                    ${escapeHtml(review.author)}
                </span>
                <span class="reviewrating">
                    ${"★".repeat(review.rating)}
                </span>
                <span class="reviewcomment">
                    ${escapeHtml(review.testimony)}
                </span>
            `;
            popupreview.appendChild(li);

        });

    }
    else{
        popupreview.innerHTML = `
            <li><em>No Reviews Yet</em></li>
        
        `;
    }
popupoverlay.style.display = "flex";
document.body.style.overflow = "hidden";
}

buildmenu();