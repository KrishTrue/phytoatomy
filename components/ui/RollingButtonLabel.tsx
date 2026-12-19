import React from "react";
import { Stack } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";

export default function RollingButtonLabel({ text }: { text: string }) {
  return (
    <Stack
      as="span"
      direction="horizontal"
      gap={0}
      className="relative inline-flex h-[1.35em] items-center overflow-hidden align-middle leading-[1.35em]"
    >
      <Text
        as="span"
        display="block"
        type="inherit"
        color="inherit"
        className="btn-roll-primary leading-[1.35em]"
      >
        {text}
      </Text>
      <Text
        as="span"
        display="block"
        aria-hidden="true"
        type="inherit"
        color="inherit"
        className="btn-roll-secondary pointer-events-none absolute inset-x-0 top-0 leading-[1.35em]"
      >
        {text}
      </Text>
    </Stack>
  );
}
