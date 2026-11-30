import { Button } from "./ui/button";
import { newsletterSubscription } from "@/app/actions/actions";

const NewsLetter = () => {
  return (
    <section className="bg-background py-15">
      <div className="text-center mb-5">
        <h5 className="text-secondary-text text-size-m font-semibold">WANT THE LATEST NIGHT CLUB NEWS</h5>
        <p className="text-secondary-text font-semibold">
          Subscribe to our newsletter and never miss an <span className="text-active-nav">Event</span>
        </p>
      </div>
      <form action={newsletterSubscription}>
        <div className="flex justify-center gap-4 items-end">
          <input name="email" type="email" placeholder="Enter Your Email" className="border-b-2 border-white placeholder:text-secondary-text py-4 px-3 w-125 my-5 text-secondary-text" />
          <Button variant="formButton" size="formButton" type="submit" className="text-secondary-text">
            SUBSCRIBE
          </Button>
        </div>
      </form>
    </section>
  );
};

export default NewsLetter;
