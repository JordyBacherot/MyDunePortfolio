import { useEffect, useState } from "react";

// WebM en AV1 (profil Main, niveau 5.0 pour le 2560×1440)
export const AV1_TYPE = 'video/webm; codecs="av01.0.12M.08"';

/**
 * L'AV1 n'est proposé que si le navigateur le décode de façon économe (décodeur matériel).
 * Sinon il le décode en logiciel : à 2560×1440, la boucle d'ambiance occupe alors le processeur en continu,
 * alors que le MP4 H.264, un peu plus lourd à télécharger, est décodé par la puce graphique partout.
 * Sondé une seule fois, dès le chargement du module (avant le montage différé de la vidéo).
 */
let av1Efficient: boolean | null = null;
const probe: Promise<boolean> =
    typeof navigator !== "undefined" && navigator.mediaCapabilities?.decodingInfo
        ? navigator.mediaCapabilities
              .decodingInfo({
                  type: "file",
                  video: { contentType: AV1_TYPE, width: 2560, height: 1440, bitrate: 1_000_000, framerate: 30 },
              })
              .then((info) => (av1Efficient = info.supported && info.powerEfficient))
              .catch(() => (av1Efficient = false))
        : Promise.resolve((av1Efficient = false));

export function usePreferAv1(): boolean {
    const [prefer, setPrefer] = useState(av1Efficient ?? false);
    useEffect(() => {
        let alive = true;
        void probe.then((value) => alive && setPrefer(value));
        return () => {
            alive = false;
        };
    }, []);
    return prefer;
}
