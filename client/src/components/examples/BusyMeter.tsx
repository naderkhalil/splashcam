import { BusyMeter } from '../BusyMeter';

export default function BusyMeterExample() {
  return (
    <div className="max-w-md">
      <BusyMeter
        courtId={1}
        currentLevel="medium"
        lastUpdated="5 min ago"
        onVote={(courtId, level) => console.log('Vote:', { courtId, level })}
      />
    </div>
  );
}