import { motion } from "framer-motion";

import {
  MapPin,
  Phone,
  MessageCircle
} from "lucide-react";



function Footer(){



const links=[
"About",
"Programs",
"Membership"
];



return(

<>


<footer

className="
relative
bg-black
border-t
border-white/10
py-16
overflow-hidden
"

>


{/* Glow */}

<motion.div

animate={{
y:[0,-30,0]
}}

transition={{
duration:5,
repeat:Infinity
}}

className="
absolute
bottom-0
left-1/2
-translate-x-1/2
w-[400px]
h-[200px]
bg-[#D4AF37]/10
blur-[100px]
rounded-full
"

/>




<div

className="
max-w-7xl
mx-auto
px-6
"

>


<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

viewport={{
once:true
}}

className="
grid
md:grid-cols-3
gap-12
"

>






{/* BRAND */}


<div>


<motion.h2

whileHover={{
scale:1.05
}}

className="
text-3xl
font-black
tracking-widest
"

>


RAGE

<span

className="
text-[#D4AF37]
drop-shadow-[0_0_15px_rgba(212,175,55,0.6)]
"

>

FITNESS

</span>


</motion.h2>




<p

className="
text-gray-400
mt-5
leading-relaxed
"

>

Elite training club built for
strength, discipline and transformation.

</p>


</div>









{/* LINKS */}


<motion.div

initial={{
opacity:0,
x:-30
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
delay:0.2
}}

viewport={{
once:true
}}

>


<h3

className="
font-bold
text-xl
mb-5
"

>

Explore

</h3>




{

links.map((item,index)=>(


<motion.p

key={index}

whileHover={{
x:8,
color:"#D4AF37"
}}

className="
text-gray-400
mb-3
cursor-pointer
transition
"

>

{item}

</motion.p>


))


}


</motion.div>










{/* CONTACT */}



<motion.div


initial={{
opacity:0,
x:30
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
delay:0.3
}}

viewport={{
once:true
}}

>



<h3

className="
font-bold
text-xl
mb-5
"

>

Contact

</h3>





<motion.p

whileHover={{
x:8
}}

className="
flex
gap-3
items-center
text-gray-400
mb-4
"

>


<MapPin

size={45}

className="text-[#D4AF37]"

/>


1st floor, AL-137, near Bansi wala, Block AL, Poorbi Shalimar Bag, Shalimar Bagh, Delhi, 110088


</motion.p>





<motion.p

whileHover={{
x:8
}}

className="
flex
gap-3
items-center
text-gray-400
"

>


<Phone

size={18}

className="text-[#D4AF37]"

/>


80100 24423


</motion.p>




</motion.div>






</motion.div>









{/* Bottom */}


<motion.div

initial={{
opacity:0
}}

whileInView={{
opacity:1
}}

transition={{
delay:0.5
}}

viewport={{
once:true
}}

className="
border-t
border-white/10
mt-12
pt-6
text-center
text-gray-500
text-sm
"

>


© {new Date().getFullYear()} Rage Fitness. All Rights Reserved.


</motion.div>



</div>


</footer>










</>

)

}


export default Footer;  