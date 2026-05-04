import type { MDXRemoteProps } from "next-mdx-remote/rsc";

import { MnemonicBox } from "@/components/wiki/MnemonicBox";
import { TipBox } from "@/components/wiki/TipBox";
import { WarningBox } from "@/components/wiki/WarningBox";

type MdxComponents = NonNullable<MDXRemoteProps["components"]>;

export function getWikiMdxComponents(): MdxComponents {
  return {
    TipBox,
    WarningBox,
    MnemonicBox,
  };
}
