import { ReactElement } from "react";
import Image from "next/image";
import { tw } from "typewind";
import Link from "next/link";

export const JoinServerSection = (): ReactElement => {
    return (
        <div>
            <div className={tw.relative.h_32.mt_44}>
                <Image src="/images/label.png" alt="Hiroshima Label" fill className={tw.object_contain} />
            </div>

            <Link href="/" className="text-neutral">Jouer</Link>
        </div>
    );
};