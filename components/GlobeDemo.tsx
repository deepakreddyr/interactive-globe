// "use client";
// import React from "react";
// import { motion } from "framer-motion";
// import dynamic from "next/dynamic";

// const World = dynamic(() => import("@/components/ui/Globe").then((m) => m.World), {
//   ssr: false,
// });

// export default function GlobeDemo() {
//   const globeConfig = {
//     pointSize: 4,
//     globeColor: "#FFFACD",
//     showAtmosphere: true,
//     atmosphereColor: "#FFFFFF",
//     atmosphereAltitude: 0.1,
//     emissive: "#FFFACD",
//     emissiveIntensity: 0.2,
//     shininess: 0.9,
//     polygonColor: "rgba(184,134,11,0.7)",
//     ambientLight: "#ffffff",
//     directionalLeftLight: "#ffffff",
//     directionalTopLight: "#ffffff",
//     pointLight: "#ffffff",
//     arcTime: 1000,
//     arcLength: 0.9,
//     rings: 1,
//     maxRings: 3,
//     initialPosition: { lat: 22.3193, lng: 114.1694 },
//     autoRotate: true,
//     autoRotateSpeed: 0.5,
//   };

//   const sampleArcs = [
//     {
//       order: 1,
//       startLat: 28.6139,
//       startLng: 77.209,
//       endLat: 3.139,
//       endLng: 101.6869,
//       arcAlt: 0.2,
//       color: "#FFD700",
//       url: "/country/india",
//       name: "India",
//     },
//     {
//       order: 2,
//       startLat: 35.6762,
//       startLng: 104.1954,
//       endLat: 22.3193,
//       endLng: 114.1694,
//       arcAlt: 0.2,
//       color: "#FFD700",
//       url: "/country/china",
//       name: "China",
//     },
//     {
//       order: 3,
//       startLat: -14.235,
//       startLng: -51.9253,
//       endLat: -22.9068,
//       endLng: -43.1729,
//       arcAlt: 0.3,
//       color: "#FFD700",
//       url: "/country/brazil",
//       name: "Brazil",
//     },
//     {
//       order: 4,
//       startLat: 40.7128,
//       startLng: -74.006,
//       endLat: 34.0522,
//       endLng: -118.2437,
//       arcAlt: 0.2,
//       color: "#FFD700",
//       url: "/country/usa",
//       name: "USA",
//     },
//     {
//       order: 5,
//       startLat: -33.8688,
//       startLng: 151.2093,
//       endLat: -27.4698,
//       endLng: 153.0251,
//       arcAlt: 0.2,
//       color: "#FFD700",
//       url: "/country/australia",
//       name: "Australia",
//     },
//     {
//       order: 6,
//       startLat: 51.5072,
//       startLng: -0.1276,
//       endLat: 48.8566,
//       endLng: 2.3522,
//       arcAlt: 0.1,
//       color: "#FFD700",
//       url: "/country/uk",
//       name: "United Kingdom",
//     },
//   ];

//   return (
//     <div className="flex flex-row items-center justify-center py-20 h-screen md:h-auto bg-black relative w-full">
//       <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-full md:h-[40rem] px-4">
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 20,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 1,
//           }}
//           className="div"
//         >
//           <h2 className="text-center text-xl md:text-4xl font-bold text-white">
//             Explore Countries Worldwide
//           </h2>
//           <p className="text-center text-base md:text-lg font-normal text-neutral-200 max-w-md mt-2 mx-auto">
//             Click on the black markers to navigate to country pages.
//           </p>
//         </motion.div>
//         <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent to-black z-40" />
//         <div className="absolute w-full -bottom-20 h-72 md:h-full z-10">
//           <World data={sampleArcs} globeConfig={globeConfig} />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const GlobeWithMarkers = dynamic(
  () => import("@/components/GlobeWithMarkers"),
  { ssr: false }
);

export default function GlobeDemo() {
  return (
    <div className="flex flex-row items-center justify-center py-20 h-screen md:h-auto bg-black relative w-full">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-full md:h-[40rem] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="div"
        >
          <h2 className="text-center text-xl md:text-4xl font-bold text-white">
            Explore Countries Worldwide
          </h2>
          <p className="text-center text-base md:text-lg font-normal text-neutral-200 max-w-md mt-2 mx-auto">
            Click on the black markers to navigate to country pages.
          </p>
        </motion.div>
        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent to-black z-40" />
        <div className="absolute w-full -bottom-20 h-72 md:h-full z-10">
          <GlobeWithMarkers />
        </div>
      </div>
    </div>
  );
}