import memojiAvatar1 from "@/assets/images/memoji-avatar-1.png";
import memojiAvatar2 from "@/assets/images/memoji-avatar-2.png";
import memojiAvatar3 from "@/assets/images/memoji-avatar-3.png";
import memojiAvatar4 from "@/assets/images/memoji-avatar-4.png";
import memojiAvatar5 from "@/assets/images/memoji-avatar-5.png";
import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

const testimonials = [
  {
    name: "Sophia Johnson",
    position: "Project Manager @ BrightFuture",
    text: "Prabhat demonstrated exceptional skill and creativity in enhancing our website. His dedication to the project made a huge impact on our user engagement and overall satisfaction.",
    avatar: memojiAvatar1,
  },
  {
    name: "Liam Walker",
    position: "Creative Director @ PixelWorks",
    text: "Prabhat frontend expertise brought our design concepts to life seamlessly. His attention to detail and user experience knowledge helped create a site that exceeded our expectations.",
    avatar: memojiAvatar2,
  },
  {
    name: "Isabella Martinez",
    position: "Lead Developer @ CodeNation",
    text: "Working with Prabhat was an absolute pleasure. His technical prowess and collaborative approach resulted in a user-friendly website that received glowing feedback from our users.",
    avatar: memojiAvatar4,
  },
  {
    name: "Ethan Brown",
    position: "CTO @ VisionaryTech",
    text: "Prabhat frontend development skills are unmatched. He not only improved our site's performance but also created an engaging, modern look that has attracted more users than ever before.",
    avatar: memojiAvatar3,
  },
  {
    name: "John Clark",
    position: "Marketing Lead @ Innovista",
    text: "Prabhat is an absolute pro! His work on our website significantly improved our marketing efforts, leading to a surge in conversions and customer interaction. Highly recommended!",
    avatar: memojiAvatar5,
  },
];


export const TestimonialsSection = () => {
  return (
    <div className="py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Happy Clients"
          title="What Clients Say About Me"
          description="Don't just take my word for it. See what my  clients have to say about my work."
        />

        <div className="mt-12 lg:mt-20 flex overflow-x-clip [mask-image:linear-gradient(to_right,_transparent,_black_10%,_black_90%,_transparent)] py-4 -my-4">
          <div className="flex gap-8 pr-8 flex-none animate-move-left [animation-duration:90s] hover:[animation-play-state:paused]">
            {[...new Array(2)].map((_, index) => (
              <div key={index} className="flex gap-8">
                {testimonials.map((testimonial) => (
                  <Card
                    key={testimonial.name}
                    className="max-w-xs md:p-8 md:max-w-md p-6 hover:-rotate-3 transition duration-300"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="size-14 bg-gray-700 inline-flex rounded-full items-center justify-center flex-shrink-0">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="size-24 max-h-full"
                        />
                      </div>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-white/40">
                          {testimonial.position}
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 md:mt-6 text-sm md:text-base">
                      {testimonial.text}
                    </p>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
