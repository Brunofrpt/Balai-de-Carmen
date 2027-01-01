import styles from "@/styles/components/contact-form.module.scss";

export default function ContactForm() {
  return (
    <form className={styles.contactForm}>
      <label htmlFor="prenom" className={styles.labels}>
        Prénom
        <input
          required
          id="prenom"
          name="prenom"
          type="text"
          autoComplete="given-name"
          className={styles.formControl}
        />
      </label>
      <label htmlFor="nom" className={styles.labels}>
        Nom
        <input
          required
          id="nom"
          name="nom"
          type="text"
          autoComplete="family-name"
          className={styles.formControl}
        />
      </label>
      <label htmlFor="email" className={styles.labels}>
        EMAIL
        <input
          required
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={styles.formControl}
        />
      </label>
      <label htmlFor="telephone" className={styles.labels}>
        Téléphone
        <input
          required
          id="telephone"
          name="telephone"
          type="tel"
          autoComplete="tel"
          className={styles.formControl}
        />
      </label>
      <label htmlFor="typeBien" className={styles.labels}>
        Type de bien
        <input
          required
          id="typeBien"
          name="typeBien"
          type="text"
          className={styles.formControl}
          placeholder="Copropriété, bureau, autre..."
        />
      </label>
      <label htmlFor="message" className={styles.labels}>
        Message
        <textarea
          required
          id="message"
          name="message"
          className={styles.formControl}
          placeholder="Parlez-nous de votre besoin..."
        />
      </label>
      <button type="submit" className={styles.button}>
        Envoyer ma demande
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
          focusable="false"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      </button>
    </form>
  );
}
