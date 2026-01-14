"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

export default function TabNavigation() {
  const segment = useSelectedLayoutSegment();
  console.log(segment);
  let value;
  switch (segment) {
    case "downloads":
      value = "downloads";
      break;
    case "test":
      value = "test";
      break;
    default:
      value = "search";
      break;
  }

  return (
    <Tabs value={value} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="search" asChild>
          <Link href="/search">Search</Link>
        </TabsTrigger>
        <TabsTrigger value="downloads" asChild>
          <Link href="/downloads">Downloads</Link>
        </TabsTrigger>
        <TabsTrigger value="test" asChild>
          <Link href="/test">Test</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
