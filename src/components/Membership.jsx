import { motion } from "framer-motion";
import { Check } from "lucide-react";


function Membership(){


const plans=[

{
name:"SILVER",
price:"₹3,000",
period:"MONTH",
features:[
"Full Gym Access",
"Modern Equipment",
"Basic Workout Guidance",
"Locker Facility"
]
},

{
name:"GOLD ELITE",
price:"₹7,500",
period:"QUARTER",
popular:true,
features:[
"Complete Gym Access",
"Trainer Guidance",
"Workout Planning",
"Diet Support",
"Priority Support"
]
},

{
name:"PLATINUM",
price:"₹24,000",
period:"YEAR",
features:[
"Premium Membership",
"Personal Training",
"Complete Fitness Support",
"Transformation Guidance",
"VIP Experience"
]
}

];



return(


<section

id="membership"

className="
relative
py-32
bg-black
overflow-hidden
"

>


{/* Glow */}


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
right-0
top-40
w-[400px]
h-[400px]
bg-[#D4AF37]/10
blur-[130px]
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





{/* Heading */}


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

duration:.8

}}



viewport={{

once:true

}}



className="
text-center
mb-20
"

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

MEMBERSHIP PLANS

</p>




<h2

className="
text-5xl
md:text-7xl
font-black
mt-5
"

>


CHOOSE YOUR


<br/>


<span className="text-[#D4AF37]">

FITNESS JOURNEY

</span>


</h2>



</motion.div>









<div

className="
grid
md:grid-cols-3
gap-8
"

>


{

plans.map((plan,index)=>(



<motion.div


key={index}



initial={{

opacity:0,

y:80,

scale:.9

}}



whileInView={{

opacity:1,

y:0,

scale:1

}}



transition={{

duration:.7,

delay:index*.2

}}



viewport={{

once:true

}}



whileHover={{

y:-15,

scale:1.03

}}



className={

plan.popular

?

`
relative
rounded-3xl
p-8
bg-[#111]
border
border-[#D4AF37]
shadow-[0_0_50px_rgba(212,175,55,.3)]
`

:

`

relative
rounded-3xl
p-8
bg-[#080808]
border
border-white/10
hover:border-[#D4AF37]/50
`

}


>



{/* Popular */}


{

plan.popular &&


<motion.div


animate={{

y:[0,-10,0]

}}



transition={{

duration:2,

repeat:Infinity

}}



className="
absolute
top-0
left-1/2
-translate-x-1/2
-translate-y-1/2
bg-[#D4AF37]
text-black
px-6
py-2
rounded-full
text-xs
font-black
tracking-widest
"

>


MOST POPULAR


</motion.div>


}





<h3

className="
text-gray-400
tracking-[4px]
font-semibold
"

>

{plan.name}

</h3>







<motion.h4


initial={{

opacity:0,

scale:.5

}}



whileInView={{

opacity:1,

scale:1

}}



transition={{

delay:.3

}}



className="
text-5xl
font-black
mt-8
text-[#D4AF37]
"

>


{plan.price}


</motion.h4>





<p

className="
text-gray-400
tracking-widest
mt-2
"

>

PER {plan.period}

</p>









<ul

className="
mt-10
space-y-5
"

>


{

plan.features.map((feature,i)=>(



<motion.li


key={i}



initial={{

opacity:0,

x:-30

}}



whileInView={{

opacity:1,

x:0

}}



transition={{

delay:i*.1

}}



className="
flex
items-center
gap-3
text-gray-300
"

>


<div

className="
w-6
h-6
rounded-full
bg-[#D4AF37]/20
flex
items-center
justify-center
"

>


<Check

size={15}

className="text-[#D4AF37]"

/>


</div>


{feature}



</motion.li>



))


}


</ul>









<motion.button


whileHover={{

scale:1.08

}}



whileTap={{

scale:.95

}}



className={

plan.popular

?

`
mt-10
w-full
py-4
rounded-full
bg-[#D4AF37]
text-black
font-bold
shadow-[0_0_25px_rgba(212,175,55,.5)]
`

:

`

mt-10
w-full
py-4
rounded-full
border
border-white/20
font-bold
hover:border-[#D4AF37]
hover:text-[#D4AF37]
`

}


>


JOIN NOW


</motion.button>





</motion.div>



))


}



</div>




</div>


</section>


)

}


export default Membership;