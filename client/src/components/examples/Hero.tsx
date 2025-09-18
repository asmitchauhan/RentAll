import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero
      onSearch={(query) => console.log('Hero search:', query)}
      onExplore={() => console.log('Explore catalog clicked')}
    />
  );
}