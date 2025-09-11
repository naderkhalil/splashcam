import { CourtCard } from '../CourtCard';

//todo: remove mock functionality
const mockCourt = {
  id: 1,
  city_slug: "los-angeles",
  name: "Venice Beach Courts", 
  neighborhood: "Venice",
  state: "CA",
  lat: 33.985,
  lng: -118.473,
  surface: "asphalt",
  indoor: false,
  lights: true,
  hoops: 6,
};

export default function CourtCardExample() {
  return (
    <div className="max-w-sm">
      <CourtCard
        court={mockCourt}
        busyLevel="medium"
        lastUpdated="5 min ago"
        showBusyMeter={true}
        onVote={(courtId, level) => console.log('Vote:', { courtId, level })}
      />
    </div>
  );
}