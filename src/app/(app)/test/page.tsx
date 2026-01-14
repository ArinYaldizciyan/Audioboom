"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Page() {
  const [timezone, setTimezone] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const conversion = new Map([
    ["GMT", +5],
    ["CST", -1],
    ["MST", -2],
    ["PST", -3],
    ["AKST", -4],
  ]);

  const handleConversion = () => {
    //Converts EST time to selected timezone
  };
  return (
    <>
      <div className="flex flex-wrap w-full">
        <div> Select EST DateTime </div>
        <Input type="time" />
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button>Select Timezone</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>UTC</DropdownMenuItem>
            <DropdownMenuItem>GMT</DropdownMenuItem>
            <DropdownMenuItem>CST</DropdownMenuItem>
            <DropdownMenuItem>MST</DropdownMenuItem>
            <DropdownMenuItem>PST</DropdownMenuItem>
            <DropdownMenuItem>AKST</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button onClick={handleConversion}>Convert</Button>
      </div>
    </>
  );
}
