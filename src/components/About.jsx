import { motion } from "framer-motion";


function About(){


const features=[

{
title:"Premium",
desc:"Equipment & Environment"
},

{
title:"Expert",
desc:"Coaches & Guidance"
}

];


return(


<section

id="about"

className="
relative
py-32
bg-black
overflow-hidden
"

>


{/* Background Glow */}

<motion.div

animate={{
y:[0,-40,0]
}}

transition={{
duration:6,
repeat:Infinity
}}

className="
absolute
top-20
right-0
w-[400px]
h-[400px]
bg-[#D4AF37]/10
blur-[120px]
rounded-full
"

/>



<div

className="
max-w-7xl
mx-auto
px-6
grid
lg:grid-cols-2
gap-20
items-center
"

>




{/* IMAGE */}


<motion.div


initial={{
opacity:0,
x:-80
}}


whileInView={{
opacity:1,
x:0
}}


transition={{
duration:0.8
}}


viewport={{
once:true
}}



className="
relative
"


>



<motion.div


animate={{

scale:[1,1.05,1]

}}


transition={{

duration:4,

repeat:Infinity

}}


className="
absolute
-inset-5
border
border-[#D4AF37]/30
rounded-[40px]
"


></motion.div>





<div

className="
relative
overflow-hidden
rounded-[40px]
shadow-[0_0_50px_rgba(212,175,55,0.2)]
"

>


<motion.img


src="
https://images.unsplash.com/photo-1534438327276-14e5300c3a48
"


alt="Rage Fitness"



initial={{
scale:1.2
}}


whileInView={{
scale:1
}}


transition={{
duration:1
}}



whileHover={{
scale:1.08
}}



className="
w-full
h-[620px]
object-cover
"



/>


<div

className="
absolute
inset-0
bg-gradient-to-t
from-black
via-transparent
to-transparent
"

/>


</div>






{/* Badge */}


<motion.div


animate={{

y:[0,-10,0]

}}


transition={{

duration:3,

repeat:Infinity

}}



className="
absolute
bottom-8
left-8
bg-black/70
backdrop-blur-xl
border
border-[#D4AF37]/30
rounded-2xl
px-8
py-5
"

>


<h3

className="
text-3xl
font-black
text-[#D4AF37]
"

>

10+

</h3>


<p

className="
text-gray-300
text-sm
"

>

Years Experience

</p>


</motion.div>



</motion.div>









{/* CONTENT */}



<motion.div


initial={{
opacity:0,
x:80
}}


whileInView={{
opacity:1,
x:0
}}


transition={{
duration:0.8
}}


viewport={{
once:true
}}

>


<p

className="
text-[#D4AF37]
uppercase
tracking-[7px]
text-sm
font-semibold
"

>

ABOUT RAGE FITNESS

</p>





<motion.h2


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
delay:0.2
}}



className="
text-5xl
md:text-6xl
font-black
leading-[1.05]
mt-6
"


>


BUILT FOR

<br/>

THOSE WHO

<br/>


<span

className="
text-[#D4AF37]
drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]
"

>

REFUSE TO QUIT

</span>


</motion.h2>







<p

className="
text-gray-400
mt-8
text-lg
leading-relaxed
"

>


Rage Fitness isn't just another gym.

It's a premium training destination
built for athletes, professionals and
people who refuse average results.

With world-class equipment, expert
coaches and an intense environment,
we help you transform your body and
unlock your true potential.


</p>







{/* FEATURES */}


<div

className="
grid
sm:grid-cols-2
gap-5
mt-10
"

>


{

features.map((item,index)=>(


<motion.div


key={index}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
delay:index*0.2
}}


whileHover={{
y:-10
}}


className="
group
bg-white/5
backdrop-blur-xl
border
border-white/10
rounded-2xl
p-6
hover:border-[#D4AF37]/50
transition
"

>


<h3

className="
text-2xl
font-bold
group-hover:text-[#D4AF37]
transition
"

>

{item.title}

</h3>


<p

className="
text-gray-400
mt-2
"

>

{item.desc}

</p>


</motion.div>


))


}



</div>



</motion.div>



</div>



</section>


)

}


export default About;