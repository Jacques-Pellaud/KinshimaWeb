"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import styles from "./gallery.module.css";

type GalleryEdition = {
  year: number;
  driveFolderId: string | null;
  folderName?: string;
  showFolderBeforePhotos?: boolean;
  subfolders?: { id: string; name: string }[];
};

const GALLERY_CONFIG = {
  password: "Kinshima2026",
  sessionKey: "kinshima-gallery-unlocked",
  photographer: "Pauline Mandrin",
  photographerUrl: "https://paulinemandrinphotographe.ch/",
  editions: [
    {
      year: 2026,
      driveFolderId: "1yoV6YA9gWdjawT3d9spCJqgkDaRzfBay",
      folderName: "Photos Pauline",
      subfolders: [
        { id: "14eZQ3GtIWc8CfgHFMQBavBSUZR30m0G3", name: "Bal" },
        { id: "1TuvlrD3voxrN_3ISEq5FC8i52RW6fBR2", name: "Groupes" },
        { id: "1Z072Fen-C3u6qU7bzX4wwpImjr_iYQIm", name: "Jour 1" },
        { id: "1XFoN67FXcp6_XTmMGTzADEF-p49GGMjj", name: "Jour 2" },
        { id: "1nMpQ0LcZijGx4ItArqJnUXl6bPxnvjq3", name: "Jour 3" },
        { id: "15TYB7tL8bW3LCfvUvUTPXtr3Gj2igKHy", name: "Studio" },
      ],
    },
    {
      year: 2025,
      driveFolderId: "1ieH55B9qx9EEOTqQkb-5dsTQlyTlAgvO",
      folderName: "Photos Pauline (officielles)",
      showFolderBeforePhotos: true,
    },
    {
      year: 2024,
      driveFolderId: "1GdMg1pSzscSguONya8BrLjrplaclRsWm",
      folderName: "Photos Pauline (officielles)",
      subfolders: [
        { id: "13mobTfZbTzLpYJEdJ3jRxQ17O0Aft3iM", name: "Jour 1" },
        { id: "1GTFKHxgdnONZ9njAu8jsN-I2T9Ruh_kV", name: "Jour 2" },
        { id: "1bgwoBkEt56lHP6GVSOXw3tHVNtKYOtHE", name: "Jour 3" },
        { id: "1RtuMpAl9-RIlvJd-VHIRm0L4RWzCYRMX", name: "Studio" },
      ],
    },
    {
      year: 2023,
      driveFolderId: "1mLisEOUEYYFJMxi8GIDiti0xmJTkLJNx",
      folderName: "Photos Pauline",
      showFolderBeforePhotos: true,
    },
  ] satisfies GalleryEdition[],
} as const;

function EyeIcon({ crossed = false }: { crossed?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {crossed ? (
        <>
          <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7" />
          <path d="M9.9 5.2A10.7 10.7 0 0112 5c5.5 0 9 7 9 7a15 15 0 01-3 3.8M6.2 6.3C4.1 7.7 3 12 3 12s3.5 7 9 7a9.9 9.9 0 004.1-.9" />
        </>
      ) : (
        <>
          <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      )}
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 118 0v3m-4 5v2" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 6.5A1.5 1.5 0 014.5 5h5l2 2H19.5A1.5 1.5 0 0121 8.5v9a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5z" />
    </svg>
  );
}

export default function GalleryClient() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [expandedYears, setExpandedYears] = useState<number[]>([2024]);
  const [selectedFolders, setSelectedFolders] = useState<
    Record<number, string | null>
  >({});
  const [storageNotice, setStorageNotice] = useState("");
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    try {
      // Restore only after hydration so server and client render the same locked view.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUnlocked(
        window.sessionStorage.getItem(GALLERY_CONFIG.sessionKey) === "true",
      );
    } catch {
      setStorageNotice(
        "La mémorisation de la session n’est pas disponible dans ce navigateur.",
      );
    } finally {
      setSessionChecked(true);
    }
  }, []);

  const submitPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password === GALLERY_CONFIG.password) {
      setPasswordError(false);
      setUnlocked(true);
      try {
        window.sessionStorage.setItem(GALLERY_CONFIG.sessionKey, "true");
        setStorageNotice("");
      } catch {
        setStorageNotice(
          "Accès autorisé pour cet onglet, mais la session ne pourra pas être mémorisée.",
        );
      }
      return;
    }

    setPasswordError(true);
  };

  const toggleEdition = (year: number) => {
    setExpandedYears((current) =>
      current.includes(year)
        ? current.filter((openYear) => openYear !== year)
        : [...current, year],
    );
  };

  const allExpanded = expandedYears.length === GALLERY_CONFIG.editions.length;
  const toggleAllEditions = () => {
    setExpandedYears(
      allExpanded ? [] : GALLERY_CONFIG.editions.map((edition) => edition.year),
    );
  };

  return (
    <div className={styles.galleryPage}>
      {!unlocked ? (
        <section className={styles.lockScreen} aria-labelledby="gallery-title">
          <div className={styles.lockCard}>
            <div className={styles.lockMark} aria-hidden="true">
              <LockIcon />
            </div>
            <p className={styles.eyebrow}>Souvenirs partagés</p>
            <h1 id="gallery-title">Galerie Kinshima</h1>
            <p className={styles.lockIntro}>
              Un espace dédié aux familles et aux proches de l’association.
              Entrez le mot de passe pour retrouver les photos des éditions.
            </p>

            <form className={styles.passwordForm} onSubmit={submitPassword}>
              <label htmlFor="gallery-password">Mot de passe</label>
              <div className={styles.passwordField}>
                <input
                  id="gallery-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={password}
                  aria-invalid={passwordError}
                  aria-describedby={
                    passwordError ? "password-error" : "password-hint"
                  }
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setPasswordError(false);
                  }}
                  placeholder="Saisissez le mot de passe"
                />
                <button
                  className={styles.visibilityButton}
                  type="button"
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  <EyeIcon crossed={showPassword} />
                </button>
              </div>
              <p id="password-hint" className={styles.passwordHint}>
                L’accès est réservé aux proches de l’événement.
              </p>
              {passwordError && (
                <p
                  id="password-error"
                  className={styles.passwordError}
                  role="alert"
                >
                  Le mot de passe ne correspond pas. Vérifiez votre saisie.
                </p>
              )}
              <button className={styles.unlockButton} type="submit">
                Accéder aux photos
                <span aria-hidden="true">→</span>
              </button>
            </form>

            {storageNotice && (
              <p className={styles.storageNotice} role="status">
                {storageNotice}
              </p>
            )}
            {!sessionChecked && (
              <span className={styles.visuallyHidden} aria-live="polite">
                Vérification de la session…
              </span>
            )}
            <p className={styles.lockFooter}>
              <span aria-hidden="true" /> Un album par année, à partager en famille
            </p>
          </div>
        </section>
      ) : (
        <div className={styles.galleryShell}>
          <section className={styles.intro} aria-labelledby="gallery-title">
            <p className={styles.eyebrow}>Les souvenirs de l’association</p>
            <h1 id="gallery-title">Des instants qui nous rassemblent.</h1>
            <p className={styles.introText}>
              Chers parents, retrouvez ici les images des dernières éditions de
              Kinshima. Ouvrez une année pour parcourir les photos directement
              dans l’album Google Drive.
            </p>
            <p className={styles.photoCredit}>
              Photographies par{" "}
              <a
                href={GALLERY_CONFIG.photographerUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {GALLERY_CONFIG.photographer}
                <span className={styles.externalMark} aria-hidden="true">
                  ↗
                </span>
              </a>
            </p>
          </section>

          <section
            className={styles.editionsSection}
            aria-labelledby="editions-title"
          >
            <div className={styles.editionsHeading}>
              <div>
                <p className={styles.eyebrow}>Parcourir les albums</p>
                <h2 id="editions-title">Les éditions</h2>
              </div>
              <button
                className={styles.toggleAllButton}
                type="button"
                onClick={toggleAllEditions}
                aria-expanded={allExpanded}
              >
                {allExpanded ? "Tout replier" : "Tout déplier"}
                <ChevronIcon />
              </button>
            </div>

            <div className={styles.editionList}>
              {GALLERY_CONFIG.editions.map((edition, index) => {
                const isOpen = expandedYears.includes(edition.year);
                const isComingSoon = edition.driveFolderId === null;
                const folders =
                  edition.subfolders ??
                  (edition.showFolderBeforePhotos && edition.driveFolderId
                    ? [
                        {
                          id: edition.driveFolderId,
                          name: edition.folderName ?? `Photos ${edition.year}`,
                        },
                      ]
                    : []);
                const selectedFolderId = selectedFolders[edition.year] ?? null;
                const selectedFolder = folders.find(
                  (folder) => folder.id === selectedFolderId,
                );
                const panelId = `edition-panel-${edition.year}`;
                const titleId = `edition-title-${edition.year}`;

                return (
                  <article
                    className={`${styles.edition} ${isOpen ? styles.editionOpen : ""}`}
                    key={edition.year}
                  >
                    <h3 className={styles.editionHeading} id={titleId}>
                      <button
                        className={styles.editionTrigger}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleEdition(edition.year)}
                      >
                        <span className={styles.editionNumber}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className={styles.editionYear}>{edition.year}</span>
                        <span
                          className={`${styles.editionBadge} ${
                            isComingSoon ? styles.comingSoonBadge : ""
                          }`}
                        >
                          {isComingSoon ? "Bientôt disponible" : "Album Google Drive"}
                        </span>
                        <span className={styles.chevron}>
                          <ChevronIcon />
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        className={styles.editionPanel}
                        id={panelId}
                        aria-labelledby={titleId}
                      >
                        {edition.driveFolderId ? (
                          <div className={styles.driveBrowser}>
                            {selectedFolder ? (
                              <>
                                <div className={styles.folderViewHeader}>
                                  <button
                                    className={styles.folderBackButton}
                                    type="button"
                                    onClick={() =>
                                      setSelectedFolders((current) => ({
                                        ...current,
                                        [edition.year]: null,
                                      }))
                                    }
                                  >
                                    <span aria-hidden="true">←</span>
                                    Dossier principal
                                  </button>
                                  <h4 className={styles.folderTitle}>
                                    {selectedFolder.name}
                                  </h4>
                                </div>
                                <iframe
                                  className={styles.driveEmbed}
                                  src={`https://drive.google.com/embeddedfolderview?id=${selectedFolder.id}#grid`}
                                  title={`Photos Kinshima ${edition.year} — ${selectedFolder.name}`}
                                  loading="lazy"
                                  referrerPolicy="strict-origin-when-cross-origin"
                                />
                              </>
                            ) : folders.length ? (
                              <>
                                <p className={styles.driveInstructions}>
                                  {edition.folderName ?? `Photos ${edition.year}`}{" "}
                                  — choisissez un dossier pour afficher ses photos ici.
                                </p>
                                <div
                                  className={styles.folderList}
                                  aria-label={`Dossiers de l’édition ${edition.year}`}
                                >
                                  {folders.map((folder) => (
                                    <button
                                      className={styles.folderButton}
                                      key={folder.id}
                                      type="button"
                                      onClick={() =>
                                        setSelectedFolders((current) => ({
                                          ...current,
                                          [edition.year]: folder.id,
                                        }))
                                      }
                                    >
                                      <FolderIcon />
                                      <span>{folder.name}</span>
                                      <span
                                        className={styles.folderArrow}
                                        aria-hidden="true"
                                      >
                                        →
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              </>
                            ) : (
                              <>
                                <p className={styles.driveInstructions}>
                                  Parcourez les photos de {edition.year} dans
                                  l’album intégré ci-dessous.
                                </p>
                                <iframe
                                  className={styles.driveEmbed}
                                  src={`https://drive.google.com/embeddedfolderview?id=${edition.driveFolderId}#grid`}
                                  title={`Album photo Kinshima ${edition.year} sur Google Drive`}
                                  loading="lazy"
                                  referrerPolicy="strict-origin-when-cross-origin"
                                />
                              </>
                            )}
                          </div>
                        ) : (
                          <div className={styles.waitingMessage}>
                            <span className={styles.waitingDot} aria-hidden="true" />
                            <p>
                              Les souvenirs de {edition.year} arrivent bientôt.
                              Revenez les découvrir prochainement.
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
