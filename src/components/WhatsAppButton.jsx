import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";


function WhatsAppButton(){


return(


<motion.a

href="https://wa.me/918010024423"

target="_blank"

rel="noopener noreferrer"


initial={{
scale:0,
opacity:0
}}


animate={{
scale:1,
opacity:1
}}


transition={{
duration:0.5,
delay:1
}}


whileHover={{
scale:1.12
}}


whileTap={{
scale:0.9
}}


className="
fixed
right-6
bottom-6
z-[100]

w-16
h-16

bg-[#25D366]

rounded-full

flex
items-center
justify-center

text-white

shadow-[0_0_35px_rgba(37,211,102,0.6)]

"


>


<MessageCircle

size={32}

/>



{/* Green Pulse */}

<span

className="
absolute
inset-0
rounded-full
bg-[#25D366]
animate-ping
opacity-30
"

/>


</motion.a>


)

}


export default WhatsAppButton;