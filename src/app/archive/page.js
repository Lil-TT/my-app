import { ReactLenis } from "lenis/react";

export default function Page() {
  return (
    <>
      <ReactLenis root />
      <div className="container">
        <div className="archive">
          <img src="/img_01.png" alt="" />
          <img src="/img_02.png" alt="" />
          <img src="/img_03.png" alt="" />
          <img src="/img_04.png" alt="" />
        </div>
      </div>
    </>
  );
}