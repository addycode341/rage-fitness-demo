import { motion } from "framer-motion";


function Gallery(){


const images=[

{
src:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
title:"Strength Zone"
},

{
src:"https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
title:"Elite Training"
},

{
src:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
title:"Workout Floor"
},

{
src:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
title:"Power Sessions"
},

{
src:"https://images.unsplash.com/photo-1599058917212-d750089bc07f",
title:"Fitness Lifestyle"
},

{
src:"https://images.unsplash.com/photo-1538805060514-97d9cc17730c",
title:"Transformation"
}

];



return(


<section

id="gallery"

className="
relative
py-32
bg-[#080808]
overflow-hidden
"

>



{/* Background Glow */}


<motion.div


animate={{

y:[0,-50,0]

}}



transition={{

duration:6,

repeat:Infinity

}}



className="
absolute
top-20
left-0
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
"

>







{/* Heading */}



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

duration:0.8

}}



viewport={{

once:true

}}



className="
mb-16
"

>



<p

className="
text-[#D4AF37]
tracking-[7px]
uppercase
text-sm
font-semibold
"

>

GALLERY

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


INSIDE


<br/>


<span

className="
text-[#D4AF37]
drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]
"

>

RAGE FITNESS

</span>


</h2>


</motion.div>








{/* Gallery */}



<div

className="
grid
md:grid-cols-12
gap-5
"

>



{

images.map((image,index)=>(



<motion.div



key={index}



initial={{

opacity:0,

y:80,

scale:0.85

}}



whileInView={{

opacity:1,

y:0,

scale:1

}}



transition={{

duration:0.7,

delay:index*0.15

}}



viewport={{

once:true,

amount:0.2

}}



whileHover={{

y:-12,

rotateX:5,

scale:1.03

}}



className={`

relative

overflow-hidden

rounded-3xl

group

perspective-1000



${

index===0 || index===3

?

"md:col-span-7"

:

"md:col-span-5"

}



h-[350px]



`}

>




{/* Image */}


<motion.img


src={image.src}

alt={image.title}



whileHover={{

scale:1.15

}}



transition={{

duration:0.8

}}



className="
w-full
h-full
object-cover
"




/>







{/* Overlay */}



<motion.div


initial={{

opacity:0

}}



whileHover={{

opacity:1

}}



className="
absolute
inset-0
bg-gradient-to-t
from-black
via-black/40
to-transparent
flex
items-end
p-8
"

>


<motion.h3


initial={{

y:40,

opacity:0

}}



whileHover={{

y:0,

opacity:1

}}



transition={{

duration:0.4

}}



className="
text-2xl
font-black
"

>


{image.title}



</motion.h3>



</motion.div>






{/* Gold Border */}



<div

className="
absolute
inset-0
border
border-transparent
group-hover:border-[#D4AF37]/50
rounded-3xl
transition
"

/>





</motion.div>



))


}



</div>



</div>



</section>


)

}


export default Gallery;