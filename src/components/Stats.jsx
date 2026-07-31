import { motion } from "framer-motion";


function Stats(){


const stats=[

{
number:"4.47",
label:"Google Rating"
},

{
number:"1000+",
label:"Happy Members"
},

{
number:"5+",
label:"Years Experience"
},

{
number:"24/7",
label:"Fitness Support"
}

];



return(


<section

className="
relative
bg-black
border-y
border-white/10
overflow-hidden
"


>





{/* GOLD LIGHT */}


<motion.div


animate={{

x:[0,100,0],

opacity:[.3,.6,.3]

}}



transition={{

duration:8,

repeat:Infinity

}}



className="
absolute
left-1/2
top-0
-translate-x-1/2
w-[400px]
h-[200px]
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
py-16
grid
grid-cols-2
md:grid-cols-4
gap-6
"

>


{

stats.map((item,index)=>(


<motion.div



key={index}



initial={{

opacity:0,

y:50,

scale:.8

}}



whileInView={{

opacity:1,

y:0,

scale:1

}}



transition={{

duration:.6,

delay:index*.15,

type:"spring"

}}



viewport={{

once:true

}}



whileHover={{

y:-10,

scale:1.05

}}



className="
group
relative
bg-white/[0.03]
backdrop-blur-xl
border
border-white/10
rounded-3xl
p-8
text-center
hover:border-[#D4AF37]
transition-all
duration-500
"

>


{/* Glow */}


<div

className="
absolute
inset-0
rounded-3xl
bg-[#D4AF37]/10
opacity-0
group-hover:opacity-100
blur-xl
transition
"

/>






<motion.h2


initial={{

opacity:0,

scale:.5

}}



whileInView={{

opacity:1,

scale:1

}}



transition={{

delay:.3+index*.1

}}



className="
relative
text-4xl
md:text-5xl
font-black
text-[#D4AF37]
"

>


{item.number}



</motion.h2>







<p

className="
relative
mt-4
text-gray-400
uppercase
tracking-[3px]
text-xs
"

>

{item.label}

</p>





</motion.div>



))


}



</div>



</section>



)

}


export default Stats;