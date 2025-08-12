export const DishCard = ({ dish }) => {
  return (
    <div>
      <img
        className="rounded-3xl p-2 opacity-85 hover:opacity-100 hover:transition"
        src={dish.image} alt={dish.title}/>
        {/* text part  */}
      <div className="p-4">
        <h3 className="text-2xl md:text-xl font-medium ">{dish.title}</h3>
        <p className="text-sm mt-1">{dish.description}</p>
      </div>
    </div>
  );
};
