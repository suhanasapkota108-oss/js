//document.getElementByTagName('h1')[0].style.display='none' 

 // $('h1').hide() // jquery helps in replacing the above one to this short form
    
$('.a').click(()=>{
   $('h1').hide(3000)
})

$('.b').click(()=>{
   $('h1').show(2000)
})

$('.c').click(()=>{
   $('h1').toggle()
})

$('.d').click(()=>{
   $('h1').slideUp()
})

$('.e').click(()=>{
   $('h1').slideDown()
})

$('.f').click(()=>{
   $('h1').slideToggle()
})

$('.g').click(()=>{
   $('h1').fadeOut()
})

$('.h').click(()=>{
   $('h1').fadeIn()
})

$('.i').click(()=>{
   $('h1').fadeToggle()
})

$('.j').click(()=>{
   $('h1').fadeTo(4000, '0.5')
})

$('.k').click(()=>{
   $('h1').remove()
}
)
$('.l').click(()=>{
   $('h1').empty()
})

$('.m').click(()=>{
   $('h1').css({color:'red', background:'pink'})
})

$('.n').click(()=>{
   $('h1').animate({marginLeft:'500px'},5000)
})
$('.o').click(()=>{
   $('h1').stop()
})

$('.p').click(()=>{
   $('h1').prepend('<input>')
})
$('.q').click(()=>{
   $('h1').append('<input>')
})
$('.r').click(()=>{
   $('h1').after('<input>')
})
$('.s').click(()=>{
   $('h1').before('<input>')
})
$('.t').click(()=>{
   $('h1').addClass('mm')
})
$('.u').click(()=>{
   $('h1').removeClass('mm')
})
$('.v').click(()=>{
   $('h1').toggleClass('mm')
})

$('.w').dblclick(()=>{
   alert("Hello")
})
$('.x').mouseover(()=>{
   alert("Hello")
})
$('.y').mouseleave(()=>{
   alert("Hello")
})
$('.z').click(()=>{
   $('h1').slideUp().slideDown()
})