import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useVideoConfig } from "remotion";
import { Easing, interpolate, useCurrentFrame } from "remotion";

import { Spectrum } from "../Visualizer/Spectrum";
import { WideSingleSong2CompositionSchemaType } from "../helpers/schema";
import { Waveform } from "../Visualizer/Waveform";
import { BassOverlay } from "../Visualizer/BassOverlay";
import { AlbumCover } from "../Visualizer/AlbumCover";
import { SongInfo } from "../Visualizer/SongInfo";
import { FONT_FAMILY } from "../helpers/font";
import { Audio } from "@remotion/media";

export const WideSingleSong2: React.FC<WideSingleSong2CompositionSchemaType> = ({
  visualizer,
  audioFileUrl,
  coverImageUrl,
  backgroundImage,
  audioOffsetInSeconds,
  songNr,
  songName,
  songArtist,
  songDurationInSeconds,
  backgroundColor,
  progressBarBackgroundColor,
  progressBarColor,
  shadowColor,
  waveColor,
  artistColor,
  songNameColor,
  durationColor,
  albumNameColor,
  rightTextOffsetY,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const audioOffsetInFrames = Math.round(audioOffsetInSeconds * fps);
  const frame = useCurrentFrame();

  const backgroundProgress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const backgroundScale = interpolate(
    backgroundProgress,
    [0, 1],
    [backgroundImage?.initialZoom ?? 1.08, 1],
  );
  const backgroundShiftHorizontal = interpolate(
    backgroundProgress,
    [0, 1],
    [backgroundImage?.initialShiftHorizontal ?? 24, 0],
  );
  const backgroundShiftVertical = interpolate(
    backgroundProgress,
    [0, 1],
    [backgroundImage?.initialShiftVertical ?? 24, 0],
  );

  return (
    // Parent flex container
    <div className="flex h-full w-full" style={{ gap: 60 }}>
      <AbsoluteFill style={{ backgroundColor }} />
      {backgroundImage?.url ? (
        <AbsoluteFill>
          <Img
            src={staticFile(backgroundImage.url)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translate(${backgroundShiftHorizontal}px, ${backgroundShiftVertical}px) scale(${backgroundScale})`,
              transformOrigin: "100% 100%",
            }}
          />
        </AbsoluteFill>
      ) : null}
      {visualizer.bassOverlay ? (
        <BassOverlay audioSrc={audioFileUrl} color={shadowColor} />
      ) : null}

      <Audio src={audioFileUrl} />

      <div className="flex-none" style={{ marginTop: 20 }}>
        <div
          className="albumCover"
          style={{
            width: 1920 / 2,
            height: 1920 / 2,
            scale: 0.85,
            // marginTop: 20,
            // marginLeft: 20,
            //
            transformStyle: "preserve-3d",
            transform: "perspective(800px) rotateY(10deg) rotateX(10deg)",
          }}
        >
          <div style={{ marginLeft: 100, marginTop: 25 }}>
            <AlbumCover
              imageUrl={coverImageUrl}
              audioSrc={audioFileUrl}
              zoomFactor={2}
              shadowColor={shadowColor}
              soundVisualizationEl={
                visualizer.type === "oscilloscope" ? (
                  <Waveform
                    waveColor={waveColor}
                    audioSrc={audioFileUrl}
                    windowInSeconds={visualizer.windowInSeconds}
                    amplitude={visualizer.amplitude}
                  />
                ) : visualizer.type === "spectrum" ? (
                  <Spectrum
                    heightFactor={0.5}
                    barColor={waveColor}
                    audioSrc={audioFileUrl}
                    mirrorWave={visualizer.mirrorWave}
                    numberOfSamples={Number(visualizer.numberOfSamples)}
                    waveLinesToDisplay={visualizer.linesToDisplay}
                  />
                ) : (
                  <></>
                )
              }
            />
          </div>
        </div>
      </div>

      {/* Right column — half width with original content */}
      <div className="relative flex-1">
        <Sequence from={-audioOffsetInFrames}>
          <div
            className="flex items-center justify-center"
            style={{
              fontFamily: FONT_FAMILY,
              marginTop: -80 + rightTextOffsetY,
              marginLeft: -40,
              transformStyle: "preserve-3d",
              transform: "perspective(800px) rotateY(-18deg) rotateX(8deg)",
              transformOrigin: "center",
            }}
          >
            <SongInfo
              artistColor={artistColor}
              albumNameColor={albumNameColor}
              songNameColor={songNameColor}
              durationColor={durationColor}
              progressBarBackgroundColor={progressBarBackgroundColor}
              progressBarColor={progressBarColor}
              songNr={songNr}
              songName={songName}
              songArtist={songArtist}
              songDurationInSeconds={songDurationInSeconds}
            />
          </div>
        </Sequence>
      </div>
    </div>
  );
};
