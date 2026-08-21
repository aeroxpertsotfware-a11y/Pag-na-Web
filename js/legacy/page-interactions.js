window.addEventListener('DOMContentLoaded', function() {
jQuery(document).ready(function(){
jQuery('body').on('click', '.nectar-post-grid-wrap .load-more-wrap > .load-more', function(){
var ccount = jQuery(this).attr('data-click') ? jQuery(this).attr('data-click') : 0;
jQuery(this).attr('data-click',parseInt(ccount)+1);
if(ccount >= 1) jQuery(this).addClass('inactive');
});

jQuery('body').on('click', '.nectar_hotspot_wrap > .nectar_hotspot.click', function(e){
  var position = jQuery(this).offset();
  var width =  jQuery(window).width();
 var remw =  width - position.left;
if(width < 400){
 var marg = position.left *(-1) + ((width - position.left) /2) + 20;
if(marg < 0) jQuery(this).siblings('.nttip').children('.inner').css('margin-left', marg+'px');
}
});

});
});
