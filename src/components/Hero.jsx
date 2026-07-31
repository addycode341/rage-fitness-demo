import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";


function Hero(){


return(


<section

className="
relative
min-h-screen
flex
items-center
overflow-hidden
"


>


{/* Background Image */}


<motion.div


initial={{
scale:1.1
}}



animate={{
scale:[1.1,1.2,1.1]
}}



transition={{
duration:20,
repeat:Infinity
}}



className="
absolute
inset-0
bg-cover
bg-center
"


style={{

backgroundImage:
"url(https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e)"

}}



/>






{/* Dark Overlay */}


<div

className="
absolute
inset-0
bg-gradient-to-r
from-black
via-black/80
to-black/40
"

/>




<div

className="
absolute
inset-0
bg-black/30
"

/>






{/* Gold Light */}


<motion.div


animate={{

x:[0,100,0],

y:[0,-50,0]

}}



transition={{

duration:8,

repeat:Infinity

}}



className="
absolute
right-0
top-40
w-[500px]
h-[500px]
bg-[#D4AF37]/10
blur-[150px]
rounded-full
"

/>






<div

className="
relative
z-10
max-w-7xl
mx-auto
px-6
w-full
pt-24
"


>


<div

className="
max-w-5xl
"

>







{/* Badge */}


<motion.div


initial={{

opacity:0,

y:-30

}}



animate={{

opacity:1,

y:0

}}



transition={{

duration:.7

}}



className="
inline-flex
items-center
gap-3
border
border-[#D4AF37]/40
bg-black/40
backdrop-blur-xl
px-5
py-2
rounded-full
text-[#D4AF37]
tracking-[5px]
text-xs
uppercase
mb-8
"


>


<span

className="
w-2
h-2
rounded-full
bg-[#D4AF37]
animate-pulse
"

/>


ELITE TRAINING CLUB


</motion.div>









{/* Heading */}



<motion.h1


initial={{

opacity:0,

y:80

}}



animate={{

opacity:1,

y:0

}}



transition={{

duration:1

}}



className="
uppercase
text-7xl
sm:text-8xl
md:text-[130px]
font-black
leading-[0.82]
tracking-tight
"


>


<motion.span

initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
delay:.2
}}

className="text-white"

>

BUILD

</motion.span>



<br/>




<motion.span

initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
delay:.35
}}


className="text-white"

>

YOUR

</motion.span>



<br/>





<motion.span


initial={{
opacity:0,
x:-50
}}

animate={{
opacity:1,
x:0
}}

transition={{
delay:.5
}}


className="
text-[#D4AF37]
drop-shadow-[0_0_35px_rgba(212,175,55,.45)]
"

>


LEGACY


</motion.span>



</motion.h1>









<motion.p


initial={{

opacity:0,

y:40

}}



animate={{

opacity:1,

y:0

}}



transition={{

delay:.7

}}



className="
text-gray-300
text-lg
md:text-xl
max-w-xl
mt-10
leading-relaxed
"


>


Rage Fitness is a premium training destination
built for athletes who choose discipline,
strength and consistency over excuses.


</motion.p>









{/* Buttons */}



<motion.div


initial={{

opacity:0,

y:40

}}



animate={{

opacity:1,

y:0

}}



transition={{

delay:1

}}



className="
flex
gap-5
mt-10
flex-wrap
"


>







<motion.button


whileHover={{

scale:1.08

}}



whileTap={{

scale:.95

}}



animate={{

boxShadow:[

"0 0 15px rgba(212,175,55,.3)",

"0 0 40px rgba(212,175,55,.7)",

"0 0 15px rgba(212,175,55,.3)"

]

}}



transition={{

duration:2,

repeat:Infinity

}}



className="
bg-[#D4AF37]
text-black
px-9
py-4
rounded-full
font-bold
flex
items-center
gap-3
"


>


START TRAINING


<ArrowRight size={20}/>


</motion.button>







<motion.a


href="tel:08010024423"



whileHover={{

scale:1.08

}}



className="
border
border-white/30
bg-white/5
backdrop-blur-md
px-9
py-4
rounded-full
flex
items-center
gap-3
hover:border-[#D4AF37]
hover:bg-[#D4AF37]
hover:text-black
transition
"


>


<Phone size={20}/>


CALL NOW


</motion.a>






</motion.div>





</div>


</div>



</section>



)

}


export default Hero;