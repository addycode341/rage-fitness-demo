import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Programs from "./components/Programs";
import Membership from "./components/Membership";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";



function App(){


return(


<motion.div


initial={{

opacity:0

}}



animate={{

opacity:1

}}



transition={{

duration:1

}}



className="
bg-black
text-white
min-h-screen
overflow-x-hidden
selection:bg-[#D4AF37]
selection:text-black
"

>


<Navbar/>


<main>


<Hero/>


<Stats/>


<About/>


<Programs/>


<Membership/>


<Gallery/>


<Reviews/>


<Contact/>


</main>



<Footer/>

<WhatsAppButton/>

</motion.div>



)

}



export default App;