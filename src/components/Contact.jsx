import { CONTACT } from "../constants";

export const Contact = () => {
  return (
    <div className="mt-14">
      <h2 className="text-center text-3xl tracking-tight my-10 lg:text-4xl">
        Contact Us
      </h2>
      <div>
        {CONTACT.map((contact, index) => {
          return (
            <p
              key={index}
              className="text-center mt-20 border-b-2 border-dotted pb-12 border-neutral-600 text-neutral-400 text-2xl lg:text-3xl" >
              {contact.value}
            </p>
          );
        })}
      </div>
    </div>
  );
};
