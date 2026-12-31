export default function FullPageSceneBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 select-none bg-[#081426]"
      style={{
        backgroundImage:
          'radial-gradient(78% 55% at 50% 0%, rgba(28, 63, 118, 0.24) 0%, rgba(8, 20, 38, 0) 70%), radial-gradient(65% 50% at 85% 60%, rgba(37, 99, 235, 0.1) 0%, rgba(8, 20, 38, 0) 72%), radial-gradient(60% 45% at 15% 85%, rgba(18, 43, 82, 0.22) 0%, rgba(8, 20, 38, 0) 72%)',
      }}
      aria-hidden="true"
    />
  );
}
