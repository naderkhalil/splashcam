import { FavoriteButton } from '../FavoriteButton';

export default function FavoriteButtonExample() {
  return (
    <div className="flex items-center gap-4 p-4">
      <FavoriteButton courtId={1} courtName="Venice Beach Courts" size="icon" />
      <FavoriteButton courtId={2} courtName="Rucker Park" size="sm" />
      <FavoriteButton courtId={3} courtName="The Cage" size="default" />
    </div>
  );
}