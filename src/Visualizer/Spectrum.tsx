import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { processFrequencyData } from "../helpers/process-frequency-data";

const spectrumContainer: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  height: "30rem",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0px",
  overflow: "hidden",
  width: "100%",
};

export const Spectrum: React.FC<{
  readonly barColor: string;
  readonly numberOfSamples: number;
  readonly waveLinesToDisplay: number;
  readonly mirrorWave: boolean;
  readonly audioSrc: string;
  readonly heightFactor: number;
  readonly linesWidth?: number;
  readonly widthPercentage?: number;
}> = ({
  barColor,
  numberOfSamples,
  waveLinesToDisplay,
  mirrorWave,
  audioSrc,
  heightFactor,
  linesWidth = 3,
  widthPercentage = 100,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: audioSrc,
    frame,
    fps,
    windowInSeconds: 30,
  });

  if (!audioData) {
    return <div style={spectrumContainer} />;
  }

  const frequencyData = visualizeAudio({
    fps,
    frame,
    audioData,
    numberOfSamples,
    optimizeFor: "speed",
    dataOffsetInSeconds,
  });

  const normalizedData = processFrequencyData(
    frequencyData,
    waveLinesToDisplay,
  );

  const frequenciesToDisplay = mirrorWave
    ? [...normalizedData.slice(1).reverse(), ...normalizedData]
    : normalizedData;

  return (
    <div style={{ ...spectrumContainer, width: `${widthPercentage}%` }}>
      {frequenciesToDisplay.map((v, i) => {
        return (
          <div
            key={i}
            style={{
              flex: 0,
              backgroundColor: barColor,
              height: `${Math.min(100 * heightFactor, 80 * heightFactor * v)}%`,
              // borderRadius: "8px",
              borderRadius: 3,
              margin: `0 ${Math.max(1, linesWidth * 0.35)}px`,
              minWidth: linesWidth,
              width: linesWidth,
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.25)", // subtle shadow
            }}
          />
        );
      })}
    </div>
  );
};
