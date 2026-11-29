"use client";

import { useSyncExternalStore } from "react";

function getYearSnapshot() {
  const currentDate = new Date();
  return currentDate.getFullYear();
}
function subscribe() {
  return function unsubscribe() {};
}

type CopyrightYearProps = {
  initialYear: number;
};

export default function CopyrightYear({ initialYear }: CopyrightYearProps) {
  function getServerSnapshot() {
    return initialYear;
  }

  const year = useSyncExternalStore(
    subscribe,
    getYearSnapshot,
    getServerSnapshot,
  );

  return year;
}
