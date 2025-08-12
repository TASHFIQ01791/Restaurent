import video from "../assets/mission.mp4"
import {MISSION} from "../constants"
export const Mission = () => {
  return (
    <section className="mt-4" id="mission">
      <h2 className="text-center text-3xl tracking-wider my-10 lg:text-4xl">
        Mission
      </h2>
      <div className="relative flex justify-center items-center"> 
        <video className="rounded-3xl w-full" src={video} muted loop autoPlay playsInline></video>
        {/* black overlay */}
        <div className="absolute h-full w-full bg-black/50"></div>
        <p className="absolute max-w-lg tracking-tighter lg:text-3xl text-center">{MISSION}</p>
      </div>
    </section>
  );
};
