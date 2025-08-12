import { SOCIAL_MEDIA_LINKS } from "../constants";

export const Footer = () => {
  return (
    <div className="mt-28 mb-10">
      <div className="flex justify-center items-center gap-6">
        {SOCIAL_MEDIA_LINKS.map((link, index) => {
          return (
            <div key={index}>
              <a href={link.href}>{link.icon}</a>
            </div>
          );
        })}
      </div>
        <p className="text-center mt-6 text-sm text-neutral-400">©Tashfiq. All rights reserved.</p>
    </div>
  );
};
