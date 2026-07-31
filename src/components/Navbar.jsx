import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


function Navbar(){


const [open,setOpen]=useState(false);



const links=[

{
name:"About",
id:"about"
},

{
name:"Programs",
id:"programs"
},

{
name:"Membership",
id:"membership"
},

{
name:"Gallery",
id:"gallery"
},

{
name:"Contact",
id:"contact"
}

];



const scroll=(id)=>{

document
.getElementById(id)
?.scrollIntoView({

behavior:"smooth"

});

setOpen(false);

};




return(



<motion.nav


initial={{
y:-120,
opacity:0
}}


animate={{
y:0,
opacity:1
}}


transition={{
duration:.8,
ease:"easeOut"
}}



className="
fixed
top-5
left-0
w-full
z-50
px-4
"

>


<div

className="
max-w-7xl
mx-auto
"

>


<div

className="
bg-black/60
backdrop-blur-2xl
border
border-white/10
rounded-2xl
shadow-[0_20px_50px_rgba(0,0,0,.5)]
"

>


<div

className="
flex
items-center
justify-between
px-6
py-4
"

>




{/* LOGO */}


<motion.div


whileHover={{
scale:1.05
}}


className="
cursor-pointer
"

>


<h1

className="
text-2xl
md:text-3xl
font-black
tracking-[7px]
text-white
"

>


RAGE

<span

className="
text-[#D4AF37]
drop-shadow-[0_0_20px_rgba(212,175,55,.8)]
"

>

FITNESS

</span>


</h1>



<p

className="
text-[8px]
md:text-[9px]
tracking-[8px]
text-gray-400
mt-1
"

>

ELITE TRAINING CLUB

</p>



</motion.div>







{/* DESKTOP MENU */}


<div

className="
hidden
md:flex
items-center
gap-8
"

>


{

links.map((link,index)=>(


<motion.button


key={link.id}



initial={{
opacity:0,
y:-20
}}


animate={{
opacity:1,
y:0
}}


transition={{
delay:index*.1
}}



onClick={()=>scroll(link.id)}



whileHover={{
y:-3
}}



className="
relative
group
uppercase
text-sm
tracking-[2px]
text-gray-300
hover:text-[#D4AF37]
transition
"

>


{link.name}



<span

className="
absolute
left-0
bottom-[-8px]
h-[2px]
w-0
bg-[#D4AF37]
group-hover:w-full
transition-all
duration-300
"

/>



</motion.button>



))


}





<motion.button


whileHover={{
scale:1.1
}}


whileTap={{
scale:.95
}}



onClick={()=>scroll("contact")}



className="
relative
overflow-hidden
bg-[#D4AF37]
text-black
px-8
py-3
rounded-full
font-black
tracking-wider
shadow-[0_0_35px_rgba(212,175,55,.5)]
"

>


JOIN NOW


</motion.button>





</div>









{/* MOBILE BUTTON */}



<motion.button


whileTap={{
scale:.9
}}


onClick={()=>setOpen(!open)}


className="
md:hidden
text-[#D4AF37]
"

>


{

open

?

<X size={30}/>

:

<Menu size={30}/>

}


</motion.button>



</div>







{/* MOBILE MENU */}


<AnimatePresence>


{

open &&


<motion.div


initial={{

opacity:0,

y:-20,

height:0

}}



animate={{

opacity:1,

y:0,

height:"auto"

}}



exit={{

opacity:0,

y:-20,

height:0

}}



transition={{

duration:.4

}}



className="
md:hidden
mt-2
bg-black/80
backdrop-blur-2xl
border
border-[#D4AF37]/20
rounded-2xl
px-6
py-6
"

>


{

links.map((link,index)=>(


<motion.button


key={link.id}



initial={{

opacity:0,

x:-30

}}



animate={{

opacity:1,

x:0

}}



transition={{

delay:index*.1

}}



onClick={()=>scroll(link.id)}



className="
block
w-full
text-left
py-3
uppercase
tracking-widest
text-gray-300
hover:text-[#D4AF37]
transition
"

>


{link.name}


</motion.button>



))


}





<motion.button


whileTap={{
scale:.95
}}



onClick={()=>scroll("contact")}



className="
mt-4
w-full
py-4
rounded-full
bg-[#D4AF37]
text-black
font-black
"

>


JOIN NOW


</motion.button>




</motion.div>


}


</AnimatePresence>





</div>


</div>


</motion.nav>


)

}


export default Navbar;