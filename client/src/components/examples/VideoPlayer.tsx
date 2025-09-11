import { VideoPlayer } from '../VideoPlayer';

export default function VideoPlayerExample() {
  return (
    <div className="max-w-2xl">
      <VideoPlayer
        courtName="Venice Beach Courts"
        isLive={true}
      />
    </div>
  );
}