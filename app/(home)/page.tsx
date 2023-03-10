import { ReactElement } from "react";
import Image from "next/image";
import { tw } from "typewind";
import { JoinServerSection } from "./join-server.section";
import { ServerInfosSection } from "./server-infos.section";

const Home = (): ReactElement => {
  return (
    <div>
      <div className={tw.relative}>
        <div className={tw.h_["25rem"]}>
          <div className={tw.absolute.z_20.w_full.h_full.bg_gradient_to_b.from_transparent.to_dark} />
          <div className={tw.absolute.z_10.w_full.h_full.bg_dark.opacity_80} />
          <Image src="/images/header.jpeg" alt="Header Image" fill className={tw.object_cover} />
        </div>

        <div className={tw.absolute.z_40.container.top_10.left_0.right_0}>
          <JoinServerSection />
          {/* @ts-expect-error Async Server Component */}
          <ServerInfosSection />
        </div>
      </div>
    </div>
  );
};

export default Home;