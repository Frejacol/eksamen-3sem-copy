import { IoMdAlert } from "react-icons/io";

const ApiErrorBanner = () => {
  return (
    <section className="bg-red-800 text-secondary-text py-4 px-6 text-center">
      <div className="flex items-center justify-center gap-2">
        <IoMdAlert className="text-secondary-text" />
        An error occurred while fetching API data, so there may be some issues with the website Try again later.
      </div>
    </section>
  );
};

export default ApiErrorBanner;
