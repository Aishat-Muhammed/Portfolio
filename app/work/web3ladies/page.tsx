import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import CaseWeb3LadiesView from "@/components/views/CaseWeb3LadiesView";
import "./page.css";

export const metadata: Metadata = pageMetadata("/work/web3ladies/", "Web3Ladies case study", "Building the systems and programmes that help a community grow: community operations, educational programmes and ecosystem partnerships for Web3Ladies.");

export default function Page() {
  return <CaseWeb3LadiesView />;
}
