import { ReactElement } from "react";
import { tw } from "typewind";
import { JoinServerSection } from "./join-server.section";
import { ServerInfosSection } from "./server-infos.section";
import { CharitySection } from "./charity.section";

const Home = (): ReactElement => {
  return (
    <div className={tw.relative}>
      <div className={tw.bg_header.pt_36.relative}>
        <div className={tw.bg_gradient_to_b.from_transparent.to_dark.absolute.top_0.left_0.w_full.h_full} />
        <div className={tw.bg_dark.opacity_80.absolute.top_0.left_0.w_full.h_full} />

        <div className={tw.relative}>
          <JoinServerSection />
          {/* @ts-expect-error Async Server Component */}
          <ServerInfosSection />
        </div>

        <div className={tw.container}>
          <CharitySection />
        </div>
      </div>


    </div >
  );
};

export default Home;