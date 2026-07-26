 
/*=========================================
  ROYAL WEDDING INVITATION
  PART 2B
==========================================*/


/*-----------------------------------
 GOLD FOIL SHIMMER EFFECT
-----------------------------------*/

.shimmer{

position:absolute;

inset:-100%;

background:

linear-gradient(

120deg,

transparent 40%,

rgba(255,255,255,.25) 48%,

rgba(255,240,170,.55) 50%,

rgba(255,255,255,.25) 52%,

transparent 60%

);

animation:

shine 8s infinite;

z-index:5;

pointer-events:none;

}


@keyframes shine{

0%{

transform:translate(-100%,-100%)
rotate(20deg);

}

40%{

transform:translate(100%,100%)
rotate(20deg);

}

100%{

transform:translate(100%,100%)
rotate(20deg);

}

}



/*-----------------------------------
 GOLD METALLIC TEXT EFFECT
-----------------------------------*/


.title,
.bride,
.groom,
.event-box h2,
.venue-box h2{


background:

linear-gradient(

180deg,

#fff2b0,

#d9a72e,

#fff0a0,

#b77a15

);


-webkit-background-clip:text;

-webkit-text-fill-color:transparent;


filter:

drop-shadow(
0 3px 2px rgba(0,0,0,.5)
);


}



/*-----------------------------------
 EMBOSSED PAPER TEXTURE
-----------------------------------*/


.content{

text-shadow:

0 1px 0 rgba(255,255,255,.08),

0 -1px 0 rgba(0,0,0,.4);

}



/*-----------------------------------
 ORNAMENT SVG HOLDERS
-----------------------------------*/


.svg-top-left,
.svg-top-right,
.svg-bottom-left,
.svg-bottom-right{


position:absolute;

width:220px;

height:220px;

z-index:10;

opacity:.85;

}



.svg-top-left{

top:30px;

left:30px;

}



.svg-top-right{

top:30px;

right:30px;

}



.svg-bottom-left{

bottom:30px;

left:30px;

}



.svg-bottom-right{

bottom:30px;

right:30px;

}




/*-----------------------------------
 MANDALA DECORATION HOLDERS
-----------------------------------*/


.svg-mandala-top,
.svg-mandala-bottom{


position:absolute;

width:300px;

height:300px;

border-radius:50%;


border:

2px solid rgba(255,220,120,.25);


opacity:.35;


}



.svg-mandala-top{

top:-80px;

left:50%;

transform:translateX(-50%);

}



.svg-mandala-bottom{


bottom:-120px;

left:50%;

transform:translateX(-50%);


}



/*-----------------------------------
 PEACOCK DECORATION HOLDERS
-----------------------------------*/


.svg-peacock-left,
.svg-peacock-right{


position:absolute;

width:260px;

height:400px;

opacity:.18;

z-index:4;


}



.svg-peacock-left{


left:-40px;

bottom:100px;


}



.svg-peacock-right{


right:-40px;

top:100px;


}



/*-----------------------------------
 ROYAL GLOW EFFECT
-----------------------------------*/


.frame,
.event-box,
.venue-box{


transition:

all .5s ease;


}



.frame:hover,
.event-box:hover,
.venue-box:hover{


box-shadow:


inset 0 0 40px rgba(255,215,120,.18),

0 0 35px rgba(255,210,80,.25);


}



/*-----------------------------------
 GOLD CORNER ORNAMENT EFFECT
-----------------------------------*/


.card:before{


background:


linear-gradient(

90deg,

transparent,

rgba(255,215,100,.15),

transparent

);


}



/*-----------------------------------
 RESPONSIVE DESIGN
-----------------------------------*/


@media(max-width:900px){


body{

padding:20px;

}



.card{

min-height:auto;

}



.content{

padding:60px 30px;

}



.title{

font-size:58px;

}



.bride,
.groom{

font-size:55px;

}



.couple{

gap:15px;

}



.frame{

padding:35px 20px;

}



.event-box p,
.venue-box p{

font-size:22px;

}



.quote{

font-size:26px;

}


.svg-top-left,
.svg-top-right,
.svg-bottom-left,
.svg-bottom-right{


width:120px;

height:120px;


}


}



/*-----------------------------------
 MOBILE SMALL DEVICES
-----------------------------------*/


@media(max-width:480px){


body{

padding:10px;

}



.card{

border-width:6px;

}



.content{

padding:45px 18px;

}



.welcome{

font-size:11px;

letter-spacing:3px;

}



.title{

font-size:45px;

}



.bride,
.groom{

font-size:44px;

}



.amp{

font-size:25px;

}



.blessing{

font-size:20px;

}



.event-box h2,
.venue-box h2{

font-size:25px;

}



.event-box p,
.venue-box p{

font-size:19px;

}



.quote{

font-size:21px;

}


}



/*-----------------------------------
 PRINT FRIENDLY
-----------------------------------*/


@media print{


body{

background:white;

padding:0;

}



.card{

box-shadow:none;

width:100%;

min-height:100vh;

}



.shimmer{

display:none;

}


}