/* eslint-disable no-unused-vars */
import { CUSINES } from "../constants";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 ,y:20},
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.8,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};


export const Expertise = () => {
  return (
    <section className="mt-14" id="expertise">
      <h2 className="text-center text-3xl tracking-wider my-10 lg:text-4xl">
        Our Expertise
      </h2>

      <motion.div className="px-4"
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      >
        {CUSINES.map((cusing, index) => {
          return (
            <motion.div key={index} className="flex items-center gap-6 border-b-4 border-dotted border-neutral-800 py-2"
            variants={itemVariants}
            >
                {/* number part  */}
                <div className="text-3xl">
                    {cusing.number}
                </div>
                {/* image part  */}
              <div className="w-1/3">
                <img
                  src={cusing.image}
                  alt={cusing.title}
                  className="rounded-xl h-auto opacity-90 transition hover:opacity-100"
                />
              </div>
              {/* text part  */}
              <div className="pl-4">
                 <h3 className="text-rose-300 text-2xl uppercase font-medium">{cusing.title}</h3>
                 <p className="text-lg mt-4">{cusing.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
