import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ArrowRight
} from "lucide-react";


function Contact(){


const details=[

{
icon:<MapPin size={22}/>,
text:"1st Floor, AL-137, Near Bansi Wala, Poorbi Shalimar Bagh, Delhi"
},

{
icon:<Phone size={22}/>,
text:"080100 24423"
},

{
icon:<Clock size={22}/>,
text:"Open Daily From 5:30 AM"
}

];


return(


<section

id="contact"

className="
relative
py-32
bg-[#080808]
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
top-20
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
"

>

CONTACT

</p>


<h2

className="
text-5xl
md:text-7xl
font-black
mt-5
"

>

READY TO

<br/>

<span className="text-[#D4AF37]">

START?

</span>


</h2>


</motion.div>







<div

className="
grid
lg:grid-cols-2
gap-12
items-center
"

>





{/* LEFT */}

<motion.div

initial={{
opacity:0,
x:-60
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


<h3

className="
text-4xl
font-black
"

>

RAGE FITNESS

</h3>



<p

className="
text-gray-400
mt-5
leading-relaxed
max-w-md
"

>

Book your fitness journey today.
Visit our premium training space
and experience a new level of strength.

</p>





<div

className="
space-y-6
mt-10
"

>


{

details.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
x:-30
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
delay:index*0.2
}}

viewport={{
once:true
}}

className="
flex
gap-5
items-center
"

>


<motion.div

whileHover={{
rotate:360,
scale:1.1
}}

transition={{
duration:0.5
}}

className="
p-4
bg-[#D4AF37]
text-black
rounded-full
shadow-[0_0_20px_rgba(212,175,55,0.4)]
"

>

{item.icon}

</motion.div>



<p

className="
text-gray-300
"

>

{item.text}

</p>


</motion.div>


))


}


</div>








<div

className="
flex
gap-5
mt-10
flex-wrap
"

>


<motion.a

href="tel:08010024423"

whileHover={{
scale:1.08
}}

whileTap={{
scale:0.95
}}

className="
bg-[#D4AF37]
text-black
px-8
py-4
rounded-full
font-bold
flex
items-center
gap-3
"

>

<Phone size={20}/>

CALL NOW

</motion.a>






<motion.a

href="https://www.google.com/maps/search/?api=1&query=Rage+Fitness+Shalimar+Bagh+Delhi"

target="_blank"

whileHover={{
scale:1.08
}}

className="
border
border-white/20
px-8
py-4
rounded-full
flex
items-center
gap-3
hover:border-[#D4AF37]
transition
"

>

<MapPin size={20}/>

MAP

</motion.a>


</div>



</motion.div>









{/* FORM CARD */}



<motion.div

initial={{
opacity:0,
x:60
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

whileHover={{
y:-10
}}

className="
bg-white/[0.03]
backdrop-blur-xl
border
border-white/10
rounded-3xl
p-10
"

>



<h3

className="
text-3xl
font-black
"

>

GET STARTED

</h3>


<p

className="
text-gray-400
mt-3
"

>

Send your details and our team will contact you.

</p>






<div

className="
space-y-4
mt-8
"

>


<input

placeholder="Your Name"

className="
w-full
bg-black/50
border
border-white/10
rounded-xl
px-5
py-4
outline-none
focus:border-[#D4AF37]
transition
"

/>



<input

placeholder="Phone Number"

className="
w-full
bg-black/50
border
border-white/10
rounded-xl
px-5
py-4
outline-none
focus:border-[#D4AF37]
transition
"

/>



<textarea

placeholder="Your Fitness Goal"

rows="4"

className="
w-full
bg-black/50
border
border-white/10
rounded-xl
px-5
py-4
outline-none
focus:border-[#D4AF37]
transition
"

/>





<motion.button

whileHover={{
scale:1.05
}}

whileTap={{
scale:0.95
}}

animate={{
boxShadow:[
"0 0 10px rgba(212,175,55,0.3)",
"0 0 30px rgba(212,175,55,0.7)",
"0 0 10px rgba(212,175,55,0.3)"
]
}}

transition={{
duration:2,
repeat:Infinity
}}

className="
w-full
bg-[#D4AF37]
text-black
py-4
rounded-xl
font-black
flex
justify-center
items-center
gap-3
"

>

<MessageCircle/>

WHATSAPP ENQUIRY

<ArrowRight size={18}/>


</motion.button>



</div>


</motion.div>



</div>



</div>


</section>


)

}


export default Contact;