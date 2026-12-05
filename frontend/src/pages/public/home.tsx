import { HomeHero } from 'src/sections/public/home/home-hero';
import { HomeSports } from 'src/sections/public/home/home-sports';
import { HomeResults } from 'src/sections/public/home/home-results';
import { HomeBenefits } from 'src/sections/public/home/home-benefits';
import { HomeOrganizers } from 'src/sections/public/home/home-organizers';
import { HomeChampionships } from 'src/sections/public/home/home-championships';

export default function HomePage() {
  return (
    <>
      <title>EnJuego | Donde comienza la competición</title>

      <HomeHero />

      <HomeBenefits />

      <HomeSports />

      <HomeChampionships />

      <HomeResults />

      <HomeOrganizers />
    </>
  );
}
