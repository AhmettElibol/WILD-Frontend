// components/layout/HexBackground.tsx
type HexBackgroundProps = {
  children: React.ReactNode;
};

export default function HexBackground({ children }: HexBackgroundProps) {
  return (
    <div
      className='relative flex justify-center w-full items-center min-h-screen p-4 sm:p-2 overflow-hidden'
      style={{
        background: "url('/hex.svg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {children}
    </div>
  );
}
