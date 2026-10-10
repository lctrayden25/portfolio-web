"use client";
import React from "react";

const Separator = ({
    orientation = "vertical",
}: {
    orientation?: "vertical" | "horizontal";
}) => (
    <span
        aria-hidden="true"
        className={
            orientation === "horizontal"
                ? "my-3 block h-px w-full bg-zinc-800"
                : "h-4 w-px shrink-0 bg-zinc-700"
        }
    />
);

export default Separator;