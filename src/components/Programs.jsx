import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";


function Programs(){


const programs=[

{
number:"01",
title:"STRENGTH TRAINING",
desc:"Build muscle, increase power and develop a stronger physique with professional guidance."
},

{
number:"02",
title:"FAT LOSS PROGRAM",
desc:"A structured training approach designed to burn fat and achieve a lean transformation."
},

{
number:"03",
title:"PERSONAL TRAINING",
desc:"One-on-one coaching with customized workouts focused on your personal fitness goals."
},

{
number:"04",
title:"FUNCTIONAL TRAINING",
desc:"Improve stamina, mobility and athletic performance through dynamic workouts."
}

];



return(


<section

id="programs"

className="
relative
py-32
bg-[#080808]
overflow-hidden
"

>


{/* GOLD GLOW */}


<motion.div


animate={{

x:[0,80,0],

y:[0,-50,0]

}}



transition={{

duration:8,

repeat:Infinity

}}



className="
absolute
left-0
top-40
w-[450px]
h-[450px]
bg-[#D4AF37]/10
blur-[140px]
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

y:60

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

OUR PROGRAMS

</p>





<h2

className="
text-5xl
md:text-7xl
font-black
leading-tight
mt-6
"

>


TRAIN HARD.


<br/>



<span

className="
text-[#D4AF37]
drop-shadow-[0_0_25px_rgba(212,175,55,.5)]
"

>

GET RESULTS.

</span>


</h2>



</motion.div>









{/* PROGRAM LIST */}



<div

className="
space-y-6
"

>



{

programs.map((program,index)=>(


<motion.div



key={index}




initial={{

opacity:0,

x:-80

}}



whileInView={{

opacity:1,

x:0

}}



transition={{

duration:.7,

delay:index*.15,

type:"spring"

}}



viewport={{

once:true

}}



whileHover={{

scale:1.02,

x:10

}}



className="
group
relative
border
border-white/10
bg-white/[0.03]
backdrop-blur-xl
rounded-3xl
p-8
md:p-10
flex
flex-col
md:flex-row
md:items-center
justify-between
gap-8
hover:border-[#D4AF37]
hover:bg-white/[0.06]
transition-all
duration-500
"

>





{/* LEFT */}



<div

className="
flex
items-center
gap-8
"

>






<motion.div


animate={{

boxShadow:[

"0 0 0 rgba(212,175,55,0)",

"0 0 25px rgba(212,175,55,.5)",

"0 0 0 rgba(212,175,55,0)"

]

}}



transition={{

duration:3,

repeat:Infinity,

delay:index

}}



className="
w-16
h-16
rounded-full
border
border-[#D4AF37]
flex
items-center
justify-center
text-[#D4AF37]
font-black
"

>


{program.number}



</motion.div>









<h3

className="
text-2xl
md:text-4xl
font-black
group-hover:text-[#D4AF37]
transition
"

>


{program.title}


</h3>



</div>









{/* RIGHT */}



<div

className="
flex
items-center
gap-8
"

>


<p

className="
text-gray-400
max-w-lg
leading-relaxed
"

>


{program.desc}


</p>







<motion.div


whileHover={{

rotate:45,

scale:1.1

}}



className="
hidden
md:flex
w-14
h-14
rounded-full
border
border-[#D4AF37]/50
items-center
justify-center
"

>


<ArrowRight

size={22}

className="
text-[#D4AF37]
"

/>


</motion.div>





</div>







</motion.div>



))


}



</div>






</div>



</section>



)

}


export default Programs;