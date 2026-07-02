/* ================================
   RESET
================================ */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    scroll-behavior:smooth;
}

body{

    background:#080808;
    color:#fff;
    font-family:'Poppins',sans-serif;
    overflow-x:hidden;

}

img{

    max-width:100%;
    display:block;

}

a{

    text-decoration:none;

}

section{

    padding:100px 8%;

}

.titulo{

    text-align:center;
    margin-bottom:60px;

}

.titulo h2{

    font-size:48px;
    color:#46ff2d;
    margin-bottom:15px;

}

.titulo p{

    color:#d0d0d0;
    font-size:18px;

}

/* ================================
   HERO
================================ */

.hero{

    position:relative;

    width:100%;
    height:100vh;

    background:url("img/hero.jpg") center center/cover no-repeat;

}

.overlay{

    position:absolute;

    inset:0;

    background:linear-gradient(

        rgba(0,0,0,.82),
        rgba(0,0,0,.55),
        rgba(0,0,0,.85)

    );

}

/* ================================
   NAVBAR
================================ */

nav{

    position:fixed;

    top:0;
    left:0;

    width:100%;

    display:flex;

    justify-content:space-between;

    align-items:center;

    padding:22px 8%;

    z-index:999;

    transition:.4s;

}

.logo{

    width:90px;

    transition:.4s;

}

.logo:hover{

    transform:scale(1.08);

}

nav ul{

    display:flex;

    gap:35px;

    list-style:none;

}

nav ul li a{

    color:white;

    font-size:17px;

    font-weight:500;

    transition:.3s;

}

nav ul li a:hover{

    color:#46ff2d;

}

/* ================================
   HERO CONTENT
================================ */

.hero-content{

    position:relative;

    z-index:5;

    display:flex;

    flex-direction:column;

    justify-content:center;

    align-items:center;

    text-align:center;

    height:100%;

    padding:20px;

}

.hero-logo{

    width:230px;

    margin-bottom:30px;

    animation:logo 1.3s ease;

}

@keyframes logo{

from{

opacity:0;

transform:translateY(-60px);

}

to{

opacity:1;

transform:translateY(0);

}

}

.hero-content h1{

    font-size:75px;

    color:#46ff2d;

    text-shadow:0 0 20px rgba(70,255,45,.4);

    margin-bottom:20px;

}

.hero-content p{

    width:700px;

    max-width:90%;

    font-size:21px;

    line-height:1.8;

    color:#efefef;

}

/* ================================
   BOTONES
================================ */

.botones{

    display:flex;

    gap:25px;

    margin-top:45px;

    flex-wrap:wrap;

    justify-content:center;

}

.btn{

    padding:17px 42px;

    border-radius:50px;

    font-size:18px;

    font-weight:600;

    transition:.35s;

}

.verde{

    background:#46ff2d;

    color:black;

}

.verde:hover{

    transform:translateY(-8px);

    box-shadow:0 0 30px #46ff2d;

}

.negro{

    border:2px solid #46ff2d;

    color:white;

}

.negro:hover{

    background:#46ff2d;

    color:black;

}

/* ================================
   NOSOTROS
================================ */

.nosotros{

    background:#0d0d0d;

}

.cards{

    display:grid;

    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));

    gap:30px;

}

.card{

    background:rgba(255,255,255,.05);

    border:1px solid rgba(255,255,255,.08);

    backdrop-filter:blur(12px);

    border-radius:25px;

    padding:35px;

    transition:.35s;

}

.card:hover{

    transform:translateY(-10px);

    box-shadow:0 0 25px rgba(70,255,45,.35);

}

.icono{

    font-size:42px;

    margin-bottom:20px;

}

.card h3{

    color:#46ff2d;

    margin-bottom:18px;

}

.card p{

    color:#d8d8d8;

    line-height:1.8;

}

/* ================================
   MENÚ
================================ */

.menu{

    background:#080808;

}

.menu-placeholder{

    max-width:700px;

    margin:auto;

    background:#121212;

    border:1px solid rgba(255,255,255,.08);

    border-radius:25px;

    padding:50px;

    text-align:center;

}

.menu-placeholder h3{

    color:#46ff2d;

    margin-bottom:20px;

    font-size:30px;

}

.menu-placeholder p{

    color:#d5d5d5;

    line-height:1.8;

}
/* ================================
   SUCURSALES
================================ */

.sucursales{

    background:#0d0d0d;

}

.sucursal-grid{

    display:grid;

    grid-template-columns:repeat(auto-fit,minmax(320px,1fr));

    gap:35px;

}

.sucursal-card{

    background:#151515;

    border-radius:22px;

    overflow:hidden;

    transition:.35s;

    border:1px solid rgba(255,255,255,.08);

}

.sucursal-card:hover{

    transform:translateY(-12px);

    box-shadow:0 0 30px rgba(70,255,45,.35);

}

.sucursal-card img{

    width:100%;

    height:240px;

    object-fit:cover;

    transition:.4s;

}

.sucursal-card:hover img{

    transform:scale(1.08);

}

.contenido{

    padding:30px;

}

.contenido h3{

    color:#46ff2d;

    font-size:28px;

    margin-bottom:15px;

}

.contenido p{

    color:#d5d5d5;

    line-height:1.8;

    margin-bottom:25px;

}

.botones-card{

    display:flex;

    gap:15px;

    flex-wrap:wrap;

}

/* ================================
   CONTACTO
================================ */

.contacto{

    background:#080808;

}

.contacto-contenido{

    display:flex;

    justify-content:center;

    gap:35px;

    flex-wrap:wrap;

}

.contacto-card{

    width:320px;

    background:#151515;

    padding:40px;

    border-radius:20px;

    text-align:center;

    border:1px solid rgba(255,255,255,.08);

    transition:.35s;

}

.contacto-card:hover{

    transform:translateY(-10px);

    box-shadow:0 0 25px rgba(70,255,45,.35);

}

.contacto-card h3{

    color:#46ff2d;

    margin-bottom:20px;

    font-size:26px;

}

.contacto-card a{

    color:white;

    font-size:18px;

    transition:.3s;

}

.contacto-card a:hover{

    color:#46ff2d;

}

/* ================================
   FOOTER
================================ */

footer{

    background:#050505;

    padding:50px 20px;

    text-align:center;

    border-top:1px solid rgba(255,255,255,.08);

}

.footer-logo{

    width:90px;

    margin:auto;

    margin-bottom:20px;

}

footer p{

    color:#a8a8a8;

    font-size:15px;

}

/* ================================
   SCROLLBAR
================================ */

::-webkit-scrollbar{

    width:10px;

}

::-webkit-scrollbar-track{

    background:#111;

}

::-webkit-scrollbar-thumb{

    background:#46ff2d;

    border-radius:30px;

}

/* ================================
   RESPONSIVE
================================ */

@media(max-width:1000px){

.hero-content h1{

font-size:55px;

}

.hero-content p{

font-size:18px;

}

nav{

padding:20px 5%;

}

nav ul{

gap:22px;

}

}

@media(max-width:768px){

nav{

flex-direction:column;

gap:20px;

background:#050505;

}

nav ul{

flex-wrap:wrap;

justify-content:center;

}

.hero{

height:auto;

min-height:100vh;

}

.hero-content{

padding-top:150px;

padding-bottom:100px;

}

.hero-logo{

width:170px;

}

.hero-content h1{

font-size:42px;

}

.hero-content p{

font-size:17px;

}

.botones{

flex-direction:column;

align-items:center;

}

.btn{

width:260px;

text-align:center;

}

.titulo h2{

font-size:36px;

}

section{

padding:80px 6%;

}

.contacto-card{

width:100%;

}

}

@media(max-width:500px){

.logo{

width:70px;

}

.hero-logo{

width:150px;

}

.hero-content h1{

font-size:34px;

}

.hero-content p{

font-size:16px;

}

.sucursal-card img{

height:200px;

}

}