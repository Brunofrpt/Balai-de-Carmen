"use client";

import Obfuscate from "react-obfuscate";
import styles from "@/styles/components/contact-details.module.scss";

type contactDetailsProps = {
  variant?: "compact" | "detailed";
};

export default function ContactDetails({
  variant = "compact",
}: contactDetailsProps) {
  return (
    <div
      className={`${styles.blocContact} ${
        variant === "detailed" ? styles.detailed : ""
      }`}
    >
      {variant === "compact" && (
        <h2 className={styles.contactTitle}>CONTACT</h2>
      )}
      <address>
        <ul className={styles.contactList} role="list">
          <li className={styles.contactItem}>
            <span className={styles.contactIcon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
            </span>
            <div className={styles.contactText}>
              {variant === "detailed" && (
                <span className={styles.labels}>Téléphone</span>
              )}
              <Obfuscate tel="+33142000000">01 42 00 00 00</Obfuscate>
            </div>
          </li>

          <li className={styles.contactItem}>
            <span className={styles.contactIcon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
            </span>
            <div className={styles.contactText}>
              {variant === "detailed" && (
                <span className={styles.labels}>email</span>
              )}
              <Obfuscate email="lebalaisdeCarmen@yahoo.fr" />
            </div>
          </li>

          <li className={styles.contactItem}>
            <span className={styles.contactIcon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div className={styles.contactText}>
              {variant === "detailed" && (
                <span className={styles.labels}>Adresse</span>
              )}
              <p>31 Boulevard Rochechouart 75009 Paris</p>
            </div>
          </li>
        </ul>
      </address>
    </div>
  );
}
