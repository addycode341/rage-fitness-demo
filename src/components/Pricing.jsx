import { motion } from "framer-motion";
import { Check } from "lucide-react";


function Pricing(){


const plans=[

{
name:"SILVER",
price:"₹3,000",
duration:"/ Month",
features:[
"Full Gym Access",
"Modern Equipment Access",
"Basic Workout Guidance",
"Locker Facility"
]
},


{
name:"GOLD ELITE",
price:"₹7,500",
duration:"/ Quarter",
popular:true,
features:[
"Everything in Silver",
"Trainer Guidance",
"Workout Planning",
"Diet Support",
"Priority Support"
]
},


{
name:"PLATINUM",
price:"₹24,000",
duration:"/ Year",
features:[
"Premium Membership",
"Personal Training",
"Complete Fitness Support",
"Priority Access",
"Transformation Guidance"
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



{/* GOLD LIGHT */}

<motion.div

animate={{

scale:[1,1.2,1],

opacity:[0.4,0.7,0.4]

}}

transition={{

duration:6,

repeat:Infinity

}}



className="
absolute
top-20
left-1/2
-translate-x-1/2
w-[550px]
h-[550px]
bg-[#D4AF37]/10
blur-[150px]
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





{/* HEADER */}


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
tracking-[8px]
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
leading-tight
"

>


CHOOSE YOUR


<br/>


<span className="text-[#D4AF37]">

FITNESS JOURNEY

</span>


</h2>



<p

className="
text-gray-400
mt-6
text-lg
"

>

Start your transformation with a plan
built for your goals.

</p>



</motion.div>









{/* CARDS */}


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

delay:index*.2,

type:"spring"

}}



viewport={{

once:true,

amount:.3

}}



whileHover={{

y:-15,

scale:1.04

}}



className={

`

relative

rounded-3xl

p-8

backdrop-blur-xl

transition-all

${

plan.popular

?

`
bg-[#111]/80
border
border-[#D4AF37]
shadow-[0_0_60px_rgba(212,175,55,.35)]
`

:

`

bg-white/[0.04]
border
border-white/10
hover:border-[#D4AF37]/50

`

}

`

}



>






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
shadow-[0_0_30px_rgba(212,175,55,.5)]
"

>

MOST POPULAR

</motion.div>


}





<h3

className="
text-gray-400
uppercase
tracking-[5px]
font-semibold
"

>

{plan.name}

</h3>







<motion.div

initial={{

scale:.5,

opacity:0

}}



whileInView={{

scale:1,

opacity:1

}}



transition={{

duration:.6

}}



className="
mt-7
"

>


<h4

className="
text-5xl
font-black
text-[#D4AF37]
"

>

{plan.price}

</h4>


<p

className="
text-gray-400
tracking-widest
mt-2
"

>

{plan.duration}

</p>


</motion.div>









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

delay:i*.12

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



className="
mt-10
w-full
py-4
rounded-full
bg-[#D4AF37]
text-black
font-black
shadow-[0_0_30px_rgba(212,175,55,.4)]
"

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


export default Pricing;