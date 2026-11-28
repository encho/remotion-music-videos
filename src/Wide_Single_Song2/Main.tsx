import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { useCurrentFrame, useVideoConfig } from "remotion";

import { Spectrum } from "../Visualizer/Spectrum";
import { WideSingleSong2CompositionSchemaType } from "../helpers/schema";
import { Waveform } from "../Visualizer/Waveform";
import { BassOverlay } from "../Visualizer/BassOverlay";
import { AlbumCover } from "../Visualizer/AlbumCover";
import { SongInfo } from "../Visualizer/SongInfo";
import { FONT_FAMILY } from "../helpers/font";
import { Audio } from "@remotion/media";

export const WideSingleSong2: React.FC<
  WideSingleSong2CompositionSchemaType
> = ({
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
  songInfoStyle,
}) => {
  const { fps, width: compositionWidth } = useVideoConfig();
  const audioOffsetInFrames = Math.round(audioOffsetInSeconds * fps);
  const frame = useCurrentFrame();

  const elapsedSeconds = frame / fps;
  const cycleDuration = backgroundImage?.cycleDurationInSeconds ?? 12;
  const phase = backgroundImage?.phaseInRadians ?? 0;
  const angle = phase + (elapsedSeconds / cycleDuration) * Math.PI * 2;

  const backgroundScale = backgroundImage?.initialZoom ?? 1.04;
  const backgroundShiftHorizontal =
    (backgroundImage?.horizontalAmplitude ?? 18) * Math.sin(angle);
  const backgroundShiftVertical =
    (backgroundImage?.verticalAmplitude ?? 12) * Math.cos(angle);

  return (
    // Parent flex container
    <div className="flex h-full w-full" style={{ gap: 60 }}>
      <AbsoluteFill style={{ backgroundColor }} />
      {backgroundImage?.url ? (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img
            src={staticFile(backgroundImage.url)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translate(${backgroundShiftHorizontal}px, ${backgroundShiftVertical}px) scale(${backgroundScale})`,
              transformOrigin: "center center",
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
              soundVisualizationEl={<></>}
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
              marginTop: -80 + songInfoStyle.offsetY,
              marginLeft: -40 + songInfoStyle.offsetX,
              transformStyle: "preserve-3d",
              transform: `scale(${songInfoStyle.zoom}) perspective(800px) rotateY(-18deg) rotateX(8deg)`,
              transformOrigin: "center",
              textShadow: songInfoStyle.shadow
                ? "0 2px 4px rgba(0, 0, 0, 0.75), 2px 4px 10px rgba(0, 0, 0, 0.55), 0 0 2px rgba(0, 0, 0, 0.9)"
                : undefined,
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

      {visualizer.type === "oscilloscope" ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "auto",
            right: "auto",
            bottom: 0,
            width: compositionWidth,
            height: 220,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0.9,
            zIndex: 10,
          }}
        >
          <Waveform
            waveColor={waveColor}
            audioSrc={audioFileUrl}
            windowInSeconds={visualizer.windowInSeconds}
            amplitude={visualizer.amplitude}
          />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "auto",
            right: "auto",
            bottom: 0,
            width: compositionWidth,
            height: 220,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0.9,
            zIndex: 10,
          }}
        >
          <Spectrum
            heightFactor={0.5}
            barColor={waveColor}
            audioSrc={audioFileUrl}
            mirrorWave={visualizer.mirrorWave}
            numberOfSamples={Number(visualizer.numberOfSamples)}
            waveLinesToDisplay={visualizer.linesToDisplay}
            linesWidth={visualizer.linesWidth}
            widthPercentage={visualizer.widthPercentage}
          />
        </div>
      )}
    </div>
  );
};
