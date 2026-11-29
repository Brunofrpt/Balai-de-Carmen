"use client";

import { useSyncExternalStore } from "react";

function getYearSnapshot() {
  const currentDate = new Date();
  return currentDate.getFullYear();
}
// L'année est relue au chargement ; aucune écoute permanente n'est installée.
// La fonction de nettoyage retournée est donc volontairement vide.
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
