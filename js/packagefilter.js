
// Packages //

function filterTours(){

let categories = [];

$('.category-filter:checked').each(function(){
categories.push($(this).val());
});

let travelers = [];

$('.traveler-filter:checked').each(function(){
travelers.push($(this).val());
});

let maxPrice = $('#priceRange').val();

let searchText = $('#searchInput')
.val()
.toLowerCase();

$('.tour-item').each(function(){

let category = $(this).data('category');
let traveler = $(this).data('traveler');
let price = parseInt($(this).data('price'));

let title = $(this)
.find('h5')
.text()
.toLowerCase();

let categoryMatch =
categories.length === 0 ||
categories.includes(category);

let travelerMatch =
travelers.length === 0 ||
travelers.includes(traveler);

let priceMatch =
price <= maxPrice;

let searchMatch =
title.includes(searchText);

if(
categoryMatch &&
travelerMatch &&
priceMatch &&
searchMatch
){
$(this).show();
}
else{
$(this).hide();
}

});

}

$('.category-filter').change(filterTours);
$('.traveler-filter').change(filterTours);

$('#priceRange').on('input',function(){

$('#priceValue').text($(this).val());

filterTours();

});

$('#searchInput').keyup(filterTours);

// Packages //