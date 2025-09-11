import { CitySelector } from '../CitySelector';

//todo: remove mock functionality
const mockCities = [
  { slug: "san-diego", name: "San Diego", state: "CA" },
  { slug: "los-angeles", name: "Los Angeles", state: "CA" },
  { slug: "san-francisco", name: "San Francisco", state: "CA" },
  { slug: "new-york", name: "New York", state: "NY" },
];

export default function CitySelectorExample() {
  return (
    <div className="p-4">
      <CitySelector cities={mockCities} />
    </div>
  );
}