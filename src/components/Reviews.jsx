import { motion } from "framer-motion";
import { Star } from "lucide-react";


function Reviews(){


const reviews=[

{
name:"Yasmin Khan",
text:"Perfect for daily lifters. Staff is well mannered and educated.",
initial:"Y"
},

{
name:"Pathaan",
text:"Such a nice gym with amazing equipment. Really loved the experience ❤️",
initial:"P"
},

{
name:"Arpit Yadav",
text:"A decent gym with all required instruments and good coaches.",
initial:"A"
}

];



return(


<section

className="
relative
py-32
bg-black
overflow-hidden
"

>


{/* GOLD GLOW */}


<motion.div


animate={{

scale:[1,1.2,1],

opacity:[.3,.6,.3]

}}



transition={{

duration:7,

repeat:Infinity

}}



className="
absolute
right-0
top-20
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
mb-16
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

GOOGLE REVIEWS

</p>




<h2

className="
text-5xl
md:text-7xl
font-black
mt-5
"

>


WHAT OUR


<br/>


<span className="text-[#D4AF37]">

MEMBERS SAY

</span>


</h2>



</motion.div>









{/* RATING */}



<motion.div


initial={{

opacity:0,

scale:.5

}}



whileInView={{

opacity:1,

scale:1

}}



transition={{

duration:.7

}}



viewport={{

once:true

}}



className="
text-center
mb-20
"

>


<motion.h3


animate={{

scale:[1,1.05,1]

}}



transition={{

duration:2,

repeat:Infinity

}}



className="
text-7xl
font-black
text-white
"

>


4.47


</motion.h3>







<div

className="
flex
justify-center
gap-2
mt-5
"

>


{

[1,2,3,4,5].map((star)=>(


<motion.div


key={star}


animate={{

rotate:[0,10,0]

}}



transition={{

duration:2,

delay:star*.1,

repeat:Infinity

}}



>


<Star

size={28}

fill="#D4AF37"

className="text-[#D4AF37]"

/>


</motion.div>


))


}



</div>




<p

className="
text-gray-400
uppercase
tracking-widest
text-sm
mt-5
"

>

Google Rating

</p>




</motion.div>









{/* REVIEW CARDS */}



<div

className="
grid
md:grid-cols-3
gap-8
"

>



{

reviews.map((review,index)=>(



<motion.div


key={index}



initial={{

opacity:0,

y:70

}}



whileInView={{

opacity:1,

y:0

}}



transition={{

delay:index*.2,

duration:.6

}}



viewport={{

once:true

}}



whileHover={{

y:-12

}}



className="
group
relative
bg-white/[0.04]
backdrop-blur-xl
border
border-white/10
rounded-3xl
p-8
hover:border-[#D4AF37]
transition-all
duration-500
"

>



{/* Stars */}



<div

className="
flex
gap-1
mb-6
"

>


{

[1,2,3,4,5].map((star)=>(


<Star

key={star}

size={18}

fill="#D4AF37"

className="text-[#D4AF37]"

/>


))


}



</div>







<p

className="
text-gray-300
text-lg
leading-relaxed
italic
"

>

"{review.text}"

</p>









<div

className="
mt-8
border-t
border-white/10
pt-6
flex
items-center
gap-4
"

>


<div

className="
w-12
h-12
rounded-full
bg-[#D4AF37]
text-black
flex
items-center
justify-center
font-black
text-xl
"

>

{review.initial}

</div>




<div>


<h4

className="
font-bold
text-xl
"

>

{review.name}

</h4>



<p

className="
text-[#D4AF37]
text-xs
tracking-widest
mt-1
"

>

VERIFIED GOOGLE REVIEW

</p>


</div>



</div>






</motion.div>



))


}



</div>






</div>



</section>



)

}


export default Reviews;