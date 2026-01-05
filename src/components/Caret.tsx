const CaretComponent = ({ x, y }: { x: number; y: number }) => {
  return (
    <div
      className="absolute w-0.5 h-[2.25em] bg-purple-500 pointer-events-none"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0)`,
        transition: "transform 120ms cubic-bezier(.22,.61,.36,1)",
      }}
    />
  );
};

export default CaretComponent;
