import { Button as MantineButton } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils";
import styles from "./BharatButton.module.css";

export type BharatButtonProps = Omit<ComponentPropsWithoutRef<typeof MantineButton>, "className"> & {
  className?: string;
};

export function BharatButton({ className, ...props }: BharatButtonProps) {
  return (
    <MantineButton className={cn(styles.root, className)} {...props} />
  );
}
