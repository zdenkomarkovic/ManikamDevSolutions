import RootShell, { rootMetadata, rootViewport } from "@/components/RootShell";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function SrLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="sr">{children}</RootShell>;
}
