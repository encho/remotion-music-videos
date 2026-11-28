import "./index.css";
import React from "react";
import { Composition, staticFile } from "remotion";
import { Visualizer } from "./Visualizer/Main";
import {
  visualizerCompositionSchema,
  wideSingleSong2CompositionSchema,
  wideSingleSongCompositionSchema,
} from "./helpers/schema";
import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import { WideSingleSong } from "./Wide_Single_Song/Main";
import { WideSingleSong2 } from "./Wide_Single_Song2/Main";
import { COLOR_THEME } from "./helpers/colorThemeSensation";
// import { COLOR_THEME } from "./helpers/colorThemeRitornoAlFuturo";
// import { COLOR_THEME } from "./helpers/colorThemeSafari";
// import { COLOR_THEME } from "./helpers/colorThemeSemplicemente";
// import { COLOR_THEME } from "./helpers/colorThemeSecondThoughts";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Visualizer"
        component={Visualizer}
        width={1920}
        height={1080}
        schema={visualizerCompositionSchema}
        // Default props you can override via CLI
        defaultProps={{
          audioOffsetInSeconds: 0,
          audioFileUrl: "03-semplicemente/02-deine-liebe-klebt.mp3",
          coverImageUrl: "03-semplicemente/semplicemente album@2x.png",
          activeIndex: 1,
          visualizer: {
            type: "spectrum" as const,
            bassOverlay: true,
            linesToDisplay: 55,
            linesWidth: 3,
            widthPercentage: 100,
            mirrorWave: false,
            numberOfSamples: "1024" as const,
          },
        }}
        calculateMetadata={async ({ props }) => {
          // Determine actual URLs using staticFile()
          const resolvedAudioUrl = staticFile(props.audioFileUrl);
          const resolvedCoverUrl = staticFile(props.coverImageUrl);

          // Load the audio to get its duration
          const input = new Input({
            source: new UrlSource(resolvedAudioUrl, {
              getRetryDelay: () => null,
            }),
            formats: ALL_FORMATS,
          });

          const durationInSeconds = await input.computeDuration();

          return {
            fps: FPS,
            durationInFrames: Math.floor(
              (durationInSeconds - props.audioOffsetInSeconds) * FPS,
            ),
            props: {
              ...props,
              // Override props to pass fully resolved URLs
              audioFileUrl: resolvedAudioUrl,
              coverImageUrl: resolvedCoverUrl,
            },
          };
        }}
      />

      <Composition
        id="WideSingleSong"
        component={WideSingleSong}
        width={1920}
        height={1080}
        schema={wideSingleSongCompositionSchema}
        // Default props you can override via CLI
        defaultProps={{
          audioOffsetInSeconds: 0,

          audioFileUrl:
            "aalglatte/album-07-sensation/solo_noi 2026-11-28 1329.wav",
          coverImageUrl:
            "aalglatte/album-07-sensation/Sensation Nero Krueger Album.jpg",
          songName: "Solo Noi",
          songArtist: "NERO KRÜGER",
          songDurationInSeconds: 3 * 60 + 37,
          songNr: "Sensation",

          backgroundColor: COLOR_THEME.background,
          progressBarBackgroundColor: COLOR_THEME.progressBar.background,
          progressBarColor: COLOR_THEME.progressBar.color,
          shadowColor: COLOR_THEME.albumShadow,
          waveColor: COLOR_THEME.wave,
          artistColor: COLOR_THEME.song.author,
          songNameColor: COLOR_THEME.song.name,
          durationColor: COLOR_THEME.song.duration,
          albumNameColor: COLOR_THEME.albumNameColor,
          // songNr: "Volume 03",
          // songNr: "Volume 03",
          // songNr: "Semplicemente.",
          // songName: "Ich Kanone Dich nicht Leben",
          // songArtist: "AAL G. LATTE",
          // songDurationInSeconds: 180 + 8,
          // songNr: "SAFARI",

          // songNr: "Ritorno al Futuro",
          // songName: "Deine Liebe klebt",
          // songArtist: "AAL G. LATTE",
          // songDurationInSeconds: 129,
          visualizer: {
            type: "spectrum" as const,
            bassOverlay: true,
            linesToDisplay: 40,
            linesWidth: 3,
            widthPercentage: 100,
            mirrorWave: false,
            numberOfSamples: "1024" as const,
          },
        }}
        calculateMetadata={async ({ props }) => {
          // Determine actual URLs using staticFile()
          const resolvedAudioUrl = staticFile(props.audioFileUrl);
          const resolvedCoverUrl = staticFile(props.coverImageUrl);

          // Load the audio to get its duration
          const input = new Input({
            source: new UrlSource(resolvedAudioUrl, {
              getRetryDelay: () => null,
            }),
            formats: ALL_FORMATS,
          });

          const durationInSeconds = await input.computeDuration();

          return {
            fps: FPS,
            durationInFrames: Math.floor(
              (durationInSeconds - props.audioOffsetInSeconds) * FPS,
            ),
            props: {
              ...props,
              // Override props to pass fully resolved URLs
              audioFileUrl: resolvedAudioUrl,
              coverImageUrl: resolvedCoverUrl,
            },
          };
        }}
      />

      <Composition
        id="WideSingleSong2"
        component={WideSingleSong2}
        width={1920}
        height={1080}
        schema={wideSingleSong2CompositionSchema}
        // Default props you can override via CLI
        defaultProps={{
          audioOffsetInSeconds: 0,

          audioFileUrl:
            "aalglatte/album-07-sensation/solo_noi 2026-11-28 1329.wav",
          coverImageUrl:
            "aalglatte/album-07-sensation/Sensation Nero Krueger Album.jpg",
          backgroundImage: {
            url: "aalglatte/album-07-sensation/Trumpet Player in Diagonal Light.png",
            initialZoom: 1.1,
            horizontalAmplitude: 20,
            verticalAmplitude: 15,
            cycleDurationInSeconds: 12,
            phaseInRadians: 0,
          },
          songName: "Solo Noi",
          songArtist: "NERO KRÜGER",
          songDurationInSeconds: 3 * 60 + 37,
          songNr: "Sensation",

          backgroundColor: COLOR_THEME.background,
          progressBarBackgroundColor: COLOR_THEME.progressBar.background,
          progressBarColor: COLOR_THEME.progressBar.color,
          shadowColor: COLOR_THEME.albumShadow,
          waveColor: COLOR_THEME.wave,
          artistColor: COLOR_THEME.song.author,
          songNameColor: COLOR_THEME.song.name,
          durationColor: COLOR_THEME.song.duration,
          albumNameColor: COLOR_THEME.albumNameColor,
          // songNr: "Volume 03",
          // songNr: "Volume 03",
          // songNr: "Semplicemente.",
          // songName: "Ich Kanone Dich nicht Leben",
          // songArtist: "AAL G. LATTE",
          // songDurationInSeconds: 180 + 8,
          // songNr: "SAFARI",

          // songNr: "Ritorno al Futuro",
          // songName: "Deine Liebe klebt",
          // songArtist: "AAL G. LATTE",
          // songDurationInSeconds: 129,
          visualizer: {
            type: "spectrum" as const,
            bassOverlay: true,
            linesToDisplay: 80,
            linesWidth: 12,
            widthPercentage: 100,
            mirrorWave: false,
            numberOfSamples: "1024" as const,
          },
          songInfoStyle: {
            offsetY: 500,
            offsetX: -150,
            zoom: 0.75,
            shadow: true,
          },
        }}
        calculateMetadata={async ({ props }) => {
          // Determine actual URLs using staticFile()
          const resolvedAudioUrl = staticFile(props.audioFileUrl);
          const resolvedCoverUrl = staticFile(props.coverImageUrl);

          // Load the audio to get its duration
          const input = new Input({
            source: new UrlSource(resolvedAudioUrl, {
              getRetryDelay: () => null,
            }),
            formats: ALL_FORMATS,
          });

          const durationInSeconds = await input.computeDuration();

          return {
            fps: FPS,
            durationInFrames: Math.floor(
              (durationInSeconds - props.audioOffsetInSeconds) * FPS,
            ),
            props: {
              ...props,
              // Override props to pass fully resolved URLs
              audioFileUrl: resolvedAudioUrl,
              coverImageUrl: resolvedCoverUrl,
            },
          };
        }}
      />
    </>
  );
};
