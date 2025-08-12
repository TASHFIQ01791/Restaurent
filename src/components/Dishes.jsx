import { DISHES } from "../constants";
import { DishCard } from "./DishCard";
export const Dishes = () => {
  return (
    <section className="mx-2">
      <h2 className="text-4xl text-center text-white mt-14 mb-8 tracking-wider">
        Our Dishes
      </h2>
      {/* image card  */}
      <div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          {DISHES.map((dish, index) => {
            return <DishCard key={index} dish={dish} />;
          })}
        </div>
      </div>
    </section>
  );
};
