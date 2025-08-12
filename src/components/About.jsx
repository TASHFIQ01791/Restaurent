import about from "../assets/About.jpeg";
import { ABOUT } from "../constants";
import { motion } from "framer-motion";

export const About = () => {
  return (
    <section className="my-10" id="about">
      <h2 className="text-center text-3xl tracking-wider my-10 lg:text-4xl">
        About Us
      </h2>
      <div className="flex flex-wrap mx-8">
        {/* text title  */}
        <div className="w-full p-8 lg:w-1/2">
          <img className="rounded-3xl lg:-rotate-3" src={about} alt="about" />
        </div>

        {/* text body */}
        <div className="w-full px-8 lg:w-1/2">
          <h2 className=" text-4xl tracking-tighter font-medium mt-6 lg:text-6xl">
            {ABOUT.header}
          </h2>
          {/* underline  */}
          <motion.div
            className="w-20 mb-8 mt-2 h-2 lg:w-36 bg-rose-300 -rotate-3 "
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          ></motion.div>
          <motion.p
            className=" m-8 text-2xl leading-relaxed tracking-wider "
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {ABOUT.content}
          </motion.p>
        </div>
      </div>
    </section>
  );
};
