const AboutComponent = ({ onClose }: { onClose: () => void }) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <>
      <div
        className="border-2 px-3! py-2! rounded-b shadow-xl fixed top-4 left-1/2 -translate-x-1/2 max-w-lg w-11/12 about"
        role="alert">
        <div className="flex gap-2 ">
          <div className="flex flex-col justify-center">
            <p className="font-bold text-center">About this project</p>
            <p className="text-sm text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore temporibus, ducimus
              ullam, pariatur, ratione ut et itaque maxime consequuntur numquam minima. Error culpa
              dignissimos, voluptates ea nobis inventore veniam repellendus.
            </p>
            <hr className="my-2" />
            <p className="text-sm text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore temporibus, ducimus
              ullam, pariatur, ratione ut et itaque maxime consequuntur numquam minima. Error culpa
              dignissimos, voluptates ea nobis inventore veniam repellendus.
            </p>
          </div>
          <div className="relative cursor-pointer p-20" onClick={handleClose}>
            <svg
              className="fill-current h-6 w-6 text-(--incorrect-color)"
              role="button"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20">
              <title>Close</title>
              <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutComponent;
