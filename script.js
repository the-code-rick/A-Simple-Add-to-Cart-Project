// const openShopping =
// 	document.querySelector('.shopping');
// const closeShopping = document.querySelector(
// 	'.close-shopping'
// );
// const list = document.querySelector('.list');
// const listCard =
// 	document.querySelector('.list-card');
// const body = document.querySelector('body');
// const quantity =
// 	document.querySelector('.quantity');
// const total = document.querySelector('.total');

// function openShop() {
// 	body.classList.add('active');
// }

// function closeShop() {
// 	body.classList.remove('active');
// }

// // add event listeners
// openShopping.addEventListener('click', openShop);
// closeShopping.addEventListener(
// 	'click',
// 	closeShop
// );

// // an arr of product info and img
// let products = [
// 	{
// 		id: 1,
// 		name: 'PRODUCT 1',
// 		image: 'img/product-1.JPG',
// 		price: 2000,
// 	},
// 	{
// 		id: 2,
// 		name: 'PRODUCT 2',
// 		image: 'img/product-2.JPG',
// 		price: 2500,
// 	},
// 	{
// 		id: 3,
// 		name: 'PRODUCT 3',
// 		image: 'img/product-3.JPG',
// 		price: 4200,
// 	},
// 	{
// 		id: 4,
// 		name: 'PRODUCT 4',
// 		image: 'img/product-5.JPG',
// 		price: 2200,
// 	},
// 	{
// 		id: 5,
// 		name: 'PRODUCT 5',
// 		image: 'img/product-6.JPG',
// 		price: 32000,
// 	},
// 	{
// 		id: 6,
// 		name: 'PRODUCT 6',
// 		image: 'img/product-7.JPG',
// 		price: 62000,
// 	},
// 	{
// 		id: 7,
// 		name: 'PRODUCT 7',
// 		image: 'img/product-8.JPG',
// 		price: 12000,
// 	},

// 	{
// 		id: 8,
// 		name: 'PRODUCT 8',
// 		image: 'img/collection-1.JPG',
// 		price: 52000,
// 	},
// 	{
// 		id: 9,
// 		name: 'PRODUCT 9',
// 		image: 'img/collection-2.JPG',
// 		price: 72000,
// 	},
// 	{
// 		id: 10,
// 		name: 'PRODUCT 10',
// 		image: 'img/collection-3.JPG',
// 		price: 12000,
// 	},
// 	{
// 		id: 11,
// 		name: 'PRODUCT 11',
// 		image: 'img/product-5.JPG',
// 		price: 42000,
// 	},
// 	{
// 		id: 12,
// 		name: 'PRODUCT 12',
// 		image: 'img/product-2.JPG',
// 		price: 32000,
// 	},
// ];

// //create an empty arr of listcards
// let listCards = [];

// //function of initApp
// const initApp = () => {
// 	products.forEach((value, key) => {
// 		let newDiv = document.createElement('div');
// 		newDiv.classList.add('item');
// 		newDiv.innerHTML = `
//         <img src="${value.image}">
//         <div class="title">${value.name}</div>
//         <div class="price">${value.price.toLocaleString()}</dive>
//         <div>
//         <button onclick="addToCart(${key})">Add To Cart</button>
//         </div>
//         `;
// 		list.appendChild(newDiv);
// 	});
// };

// initApp();

// // add to cart function
// const addToCart = (key) => {
// 	if (listCards[key] == null) {
// 		listCards[key] = JSON.parse(
// 			JSON.stringify(products[key])
// 		);
// 		listCards[key].quantity = 1;
// 	}
// 	reloadCart();
// };

// // reloadCart function
// const reloadCart = () => {
// 	listCard.innerHTML = '';
// 	let count = 0;
// 	let totalPrice = 0;

// 	listCards.forEach((value, key) => {
// 		totalPrice += value.price;
// 		count += value.quantity;

// 		if (value != null) {
// 			let newDiv = document.createElement('li');
// 			newDiv.innerHTML = `
//             <div><img src='${value.image}'></div>
//             <div class='cardTitle'>${
// 							value.name
// 						}</div>
//             <div class='cardPrice'>${value.price.toLocaleString()}</div>

//             <div>
//                 <button style='background-color: #560bad' class='cardButton' onclick ='changeQuantity(${key}, ${
// 				value.quantity - 1
// 			}')>-</button>
//             <div class='count'>${count}</div>
//                 <button style='background-color: #560bad' class='cardButton' onclick ='changeQuantity(${key}, ${
// 				value.quantity + 1
// 			}')>+</button>

//             </div>
//             `;
// 			listCard.appendChild(newDiv);
// 		}
// 		total.innerText = totalPrice.toLocaleString();
// 		quantity.innerText = count;
// 	});
// };

// // changeQuantity function
// const changeQuantity = (key, quantity) => {
// 	if (quantity == 0) {
// 		delete listCards[key];
// 	} else {
// 		listCards[key].quantity = quantity;
// 		listCards[key].price =
// 			quantity * products[key].price;
// 	}
// 	reloadCart();
// };

const openShopping =
	document.querySelector('.shopping');
const closeShopping = document.querySelector(
	'.close-shopping'
);
const body = document.querySelector('body');
const list = document.querySelector('.list');
const listCard =
	document.querySelector('.list-card');
const quantity =
	document.querySelector('.quantity');
const total = document.querySelector('.total');

//function to open cart
const openCart = () => {
	body.classList.add('active');
};

//function to close cart
const closeCart = () => {
	body.classList.remove('active');
};

openShopping.addEventListener('click', openCart);

closeShopping.addEventListener(
	'click',
	closeCart
);

let products = [
	{
		id: 1,
		name: 'PRODUCT 1',
		image: 'img/product-1.JPG',
		price: 2000,
	},
	{
		id: 2,
		name: 'PRODUCT 2',
		image: 'img/product-2.JPG',
		price: 2500,
	},
	{
		id: 3,
		name: 'PRODUCT 3',
		image: 'img/product-3.JPG',
		price: 4200,
	},
	{
		id: 4,
		name: 'PRODUCT 4',
		image: 'img/product-5.JPG',
		price: 2200,
	},
	{
		id: 5,
		name: 'PRODUCT 5',
		image: 'img/product-6.JPG',
		price: 32000,
	},
	{
		id: 6,
		name: 'PRODUCT 6',
		image: 'img/product-7.JPG',
		price: 62000,
	},
	{
		id: 7,
		name: 'PRODUCT 7',
		image: 'img/product-8.JPG',
		price: 12000,
	},

	{
		id: 8,
		name: 'PRODUCT 8',
		image: 'img/collection-1.JPG',
		price: 52000,
	},
	{
		id: 9,
		name: 'PRODUCT 9',
		image: 'img/collection-2.JPG',
		price: 72000,
	},
	{
		id: 10,
		name: 'PRODUCT 10',
		image: 'img/collection-3.JPG',
		price: 12000,
	},
	{
		id: 11,
		name: 'PRODUCT 11',
		image: 'img/product-5.JPG',
		price: 42000,
	},
	{
		id: 12,
		name: 'PRODUCT 12',
		image: 'img/product-2.JPG',
		price: 32000,
	},
];

let listCards = [];

const initApp = () => {
	products.forEach((value, key) => {
		let newDiv = document.createElement('div');
		newDiv.classList.add('item');
		newDiv.innerHTML = `
        <img src="${value.image}">
        <div class="title">${value.name}</div>
        <div class="price">${value.price.toLocaleString()}</div>
        <button onclick="addToCart(${key})">Add To Cart</button>
        `;
		list.appendChild(newDiv);
	});
};

initApp();

const addToCart = (key) => {
	if (listCards[key] == null) {
		listCards[key] = JSON.parse(
			JSON.stringify(products[key])
		);
		listCards[key].quantity = 1;
	}
	reloadCart();
};

const reloadCart = () => {
	listCard.innerHTML = '';
	let count = 0;
	let totalPrice = 0;

	listCards.forEach((value, key) => {
		totalPrice += value.price;
		count += value.quantity;

		if (value != null) {
			let newLi = document.createElement('li');
			newLi.innerHTML = `
            <div><img src="${value.image}"></div>
            <div class="cardTitle">${
							value.name
						}</div>
            <div class="cardPrice">${value.price.toLocaleString()}</div>

            <div>
                <button style="background-color: #560bad" class="cardButton" onclick="changeQuantity(${key}, ${
				value.quantity - 1
			})">-</button>

            <div class="count">${count}</div>
                <button style="background-color: #560bad" class="cardButton" onclick="changeQuantity(${key}, ${
				value.quantity + 1
			})">+</button>
            </div>
            `;
			listCard.appendChild(newLi);
		}
		total.innerText = totalPrice.toLocaleString();
		quantity.innerText = count;
	});
};

const changeQuantity = (key, quantity) => {
	if (quantity == 0) {
		delete listCards[key];
	} else {
		listCards[key].quantity = quantity;
		listCards[key].price =
			quantity * products[key].price;
	}
	reloadCart();
};
