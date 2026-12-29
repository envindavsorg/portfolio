import "../globals.css";

import type { ReactNode } from "react";

import { createMetadata, Document } from "@/components/Document";

export { viewport } from "@/components/Document";

export const metadata = createMetadata("en");

const Layout = ({ children }: { children: ReactNode }) => (
  <Document locale="en">{children}</Document>
);

export default Layout;
