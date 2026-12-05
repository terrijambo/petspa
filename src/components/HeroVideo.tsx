export function HeroVideo() {
  return (
    <video
      aria-hidden="true"
      autoPlay
      loop
      muted
      playsInline
      poster="/images/salon-hero.jpg"
      src="/salon-hero.mp4"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
