// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { 
  containerVariants, 
  itemVariants, 
  reviewerVariants, 
  customerImageHover 
} from "../animation"

import { REVIEW } from "../constants";
import reviewer from "../assets/xaviour.jpeg";
import customer1 from "../assets/customer1.jpeg";
import customer2 from "../assets/customer2.jpeg";
import customer3 from "../assets/customer3.jpeg";
import customer4 from "../assets/customer4.jpeg";

export const Review = () => {
  return (
    <section className="mb-8 px-6" id="review">
      <motion.div
        className="flex flex-col items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.p
          className="mb-10 text-3xl leading-normal tracking-tighter lg:mx-40 lg:mt-40 lg:text-[3.5rem] text-center"
          variants={itemVariants}
        >
          {REVIEW.content}
        </motion.p>

        <motion.div
          className="flex justify-center items-center gap-6 mb-12"
          variants={reviewerVariants}
        >
          <img
            src={reviewer}
            alt={REVIEW.name}
            width={80}
            className="rounded-full border"
          />
          <div>
            <p className="tracking-tighter font-semibold">{REVIEW.name}</p>
            <p className="text-neutral-500 text-sm">{REVIEW.profession}</p>
          </div>
        </motion.div>

        <div className="flex flex-col justify-center items-center gap-4 md:flex-row">
          {[customer1, customer2, customer3, customer4].map((customer, index) => (
            <motion.img
              key={index}
              src={customer}
              alt=""
              className="rounded-br-3xl rounded-tl-3xl object-cover h-96 w-80 md:h-80 md:w-60 cursor-pointer shadow-lg"
              variants={itemVariants}
              whileHover={customerImageHover}
              whileTap={{scale:0.95}}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};
