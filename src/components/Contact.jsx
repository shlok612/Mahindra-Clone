import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} />
  </div>
);

const Contact = () => {
  return (
    <div id="contact" className="my-20 min-h-96 w-screen  px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/imgs/pc2.jpeg"
            clipClass="contact-clip-path-1"
          />
          <ImageClipBox
            src="/imgs/web.jpeg"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          
          <ImageClipBox
            src="/imgs/Shlokprof.jpg"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="flex flex-col items-center text-center space-y-16">
          <p className="mb-10 text-[25px] uppercase" style={{ fontFamily: 'roboto' }}>
            This was Shlok Katiyar
          </p>

          <AnimatedTitle
            title="Building impactful websites blending <br /> creativity with code"
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />
          <a
            href="mailto:shlokkatiyar62@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              title="Email me"
            />
          </a>


        </div>
      </div>
    </div>
  );
};

export default Contact;