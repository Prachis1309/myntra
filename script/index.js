let bagitems=[];

onload();

function onload(){
let bagitemstr=localStorage.getItem('bagitems');
bagitems=bagitemstr ? JSON.parse(bagitemstr) : [];
displaybagitem();
displayitem();
}


function addtobag(itemID){
    bagitems.push(itemID);
    localStorage.setItem('bagitems', JSON.stringify(bagitems));
    displaybagitem();
}

function displaybagitem(){
    let bagitemcountelement=document.querySelector('.bagitemcount');
    if(bagitems.length> 0){
    bagitemcountelement.innerText= bagitems.length;
     bagitemcountelement.style.visibility='visible';
    }
    else{
         bagitemcountelement.style.visibility='hidden';
    }
}

function displayitem(){

let itemsContainerElement=document.querySelector('.items-container');
if(!itemsContainerElement){
    return;
}

let innerHTML='';

items.forEach(item=>{
    innerHTML+=`
<div class="item-container">
                <img class="item-img" src="${item.image}" alt="1">
                <div class="rating">
                    ${item.rating.stars} ⭐ | ${item.rating.count}
                </div>
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="original-price">Rs ${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                </div>
                <button class="btn-add-bag" onclick="addtobag(${item.id})">Add to Bag</button>
</div>`;

   itemsContainerElement.innerHTML= innerHTML;
});

}


