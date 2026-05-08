import React from "react";

export default function CertificateModal({ open, src, downloadUrl, onClose }) {
  if (!open) return null;

  return (
    <div className="modal" aria-hidden={!open} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close" type="button" onClick={onClose}>
          ✕
        </button>

        <iframe src={src} title="Certificate preview" frameBorder="0" />

        {downloadUrl ? (
          <a className="btn" href={downloadUrl} target="_blank" rel="noopener noreferrer">
            Download
          </a>
        ) : null}
      </div>
    </div>
  );
}