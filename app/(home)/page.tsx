import { ReactElement } from "react";
import { tw } from "typewind";
import { JoinServerSection } from "./join-server.section";
import { ServerInfosSection } from "./server-infos.section";
import { CharitySection } from "./charity.section";
import { TopVoteSection } from "./top-vote.section";

const Home = (): ReactElement => {
  return (
    <div className={tw.relative}>
      <div className={tw.bg_header.pt_36.relative}>
        <div className={tw.bg_gradient_to_b.from_transparent.to_dark.absolute.top_0.left_0.w_full.h_full} />
        <div className={tw.bg_dark.opacity_90.absolute.top_0.left_0.w_full.h_full} />

        <div className={tw.relative.container}>
          <JoinServerSection />

          {/* @ts-expect-error Async Server Component */}
          <ServerInfosSection />

          <CharitySection />
        </div>
      </div>

      <div className={tw.container}>
        {/* @ts-expect-error Async Server Component */}
        <TopVoteSection />
      </div>
    </div >
  );
};

export default Home;